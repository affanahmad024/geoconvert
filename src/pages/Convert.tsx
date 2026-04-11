import { useState, useCallback, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSEO } from '@/lib/use-seo';
import { useAuth } from '@/lib/auth-context';
import { api, type CRSResult, type JobResult } from '@/lib/api';
import Papa from 'papaparse';
import { useDropzone } from 'react-dropzone';
import {
  Upload, FileSpreadsheet, X, ChevronRight, ChevronLeft, Search, ArrowRightLeft,
  Download, CheckCircle, AlertTriangle, RefreshCw, Table, Map, AlertCircle, Loader2, Mail
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet default icon
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
const DefaultIcon = L.icon({ iconUrl, shadowUrl: iconShadow, iconSize: [25, 41], iconAnchor: [12, 41] });
L.Marker.prototype.options.icon = DefaultIcon;

type FileData = Record<string, unknown>[];

// Defined outside Convert to prevent remounting on each render (which kills input focus)
function CRSSelector({ label, value, search, onSearch, results: res, show, setShow, onSelect, id }: {
  label: string; value: CRSResult | null; search: string; onSearch: (s: string) => void;
  results: CRSResult[]; show: boolean; setShow: (b: boolean) => void; onSelect: (e: CRSResult) => void; id: string;
}) {
  return (
    <div className="relative">
      <label className="block text-sm font-medium text-surface-300 mb-2">{label}</label>
      {value ? (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-800 border border-primary-500/30">
          <span className="text-xs font-bold font-mono text-primary-400 bg-primary-500/10 px-1.5 py-0.5 rounded shrink-0">EPSG:{value.code}</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white truncate">{value.name}</p>
            <p className="text-xs text-surface-500 truncate">{value.area}</p>
          </div>
          <button onClick={() => { onSelect(null!); onSearch(''); setShow(false); }} className="p-1 text-surface-500 hover:text-white bg-transparent border-none cursor-pointer shrink-0" aria-label="Remove selection"><X size={16} /></button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-500" />
            <input
              id={id}
              type="text"
              value={search}
              onChange={e => { onSearch(e.target.value); setShow(true); }}
              onFocus={() => setShow(true)}
              onBlur={() => setTimeout(() => { setShow(false); onSearch(''); }, 150)}
              placeholder='Search EPSG code, name, or region…'
              className="input-field pl-10"
              autoComplete="off"
              style={{ paddingLeft: "2.5rem" }}
            />
          </div>
          {show && (
            <div className="absolute z-50 left-0 right-0 mt-1 max-h-64 overflow-y-auto rounded-xl shadow-2xl" onMouseDown={e => e.preventDefault()} style={{ background: 'var(--color-surface-800)', border: '1px solid var(--color-surface-600)' }}>
              {res.length === 0 ? (
                <div className="p-4 text-sm text-surface-500 text-center">
                  {search ? 'No matching CRS found' : 'Type to search...'}
                </div>
              ) : res.map(e => {
                const typeLabel = e.type.replace('_CRS', '').replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (c: string) => c.toUpperCase());
                const typeStyle = ({
                  GEOGRAPHIC_2D_CRS: 'text-sky-400 bg-sky-500/10',
                  GEOGRAPHIC_3D_CRS: 'text-cyan-400 bg-cyan-500/10',
                  PROJECTED_CRS: 'text-violet-400 bg-violet-500/10',
                  GEOCENTRIC_CRS: 'text-orange-400 bg-orange-500/10',
                  VERTICAL_CRS: 'text-emerald-400 bg-emerald-500/10',
                  COMPOUND_CRS: 'text-yellow-400 bg-yellow-500/10',
                } as Record<string, string>)[e.type] ?? 'text-surface-400 bg-surface-700/50';
                return (
                  <button
                    key={e.code}
                    onClick={() => { onSelect(e); setShow(false); onSearch(''); }}
                    className="w-full text-left px-4 py-3 hover:bg-surface-700/50 transition-colors cursor-pointer bg-transparent border-none border-b border-surface-700/30 last:border-b-0"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-bold font-mono text-primary-400 bg-primary-500/10 px-1.5 py-0.5 rounded shrink-0">EPSG:{e.code}</span>
                      <span className="text-sm text-surface-100 font-medium leading-snug">{e.name}</span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${typeStyle}`}>{typeLabel}</span>
                      <span className="text-xs text-surface-600">·</span>
                      <span className="text-xs text-surface-500">{e.unit}</span>
                      <span className="text-xs text-surface-600">·</span>
                      <span className="text-xs text-surface-500 truncate">{e.area}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Helper to debounce search
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
}

export default function Convert() {
  useSEO('Convert Coordinates', 'Upload your CSV or Excel file, select source and target CRS from 6,000+ EPSG systems, and download transformed coordinates instantly.');

  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  // Step 1 state
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<FileData>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [parseError, setParseError] = useState('');

  // Step 2 state
  const [sourceCRS, setSourceCRS] = useState<CRSResult | null>(null);
  const [targetCRS, setTargetCRS] = useState<CRSResult | null>(null);
  const [xCol, setXCol] = useState('');
  const [yCol, setYCol] = useState('');
  const [sourceSearch, setSourceSearch] = useState('');
  const [targetSearch, setTargetSearch] = useState('');
  
  // Async search results
  const [sourceResults, setSourceResults] = useState<CRSResult[]>([]);
  const [targetResults, setTargetResults] = useState<CRSResult[]>([]);
  
  const debouncedSourceSearch = useDebounce(sourceSearch, 1000);
  const debouncedTargetSearch = useDebounce(targetSearch, 1000);

  const [showSourceDropdown, setShowSourceDropdown] = useState(false);
  const [showTargetDropdown, setShowTargetDropdown] = useState(false);

  // Step 3 state
  const [jobResult, setJobResult] = useState<JobResult | null>(null);
  const [processing, setProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'table' | 'map'>('table');

  // Auto-detect coordinate columns
  const autoDetect = useCallback((cols: string[]) => {
    const xNames = ['x', 'longitude', 'long', 'lon', 'easting', 'east', 'x_coord'];
    const yNames = ['y', 'latitude', 'lat', 'northing', 'north', 'y_coord'];
    const foundX = cols.find(c => xNames.includes(c.toLowerCase()));
    const foundY = cols.find(c => yNames.includes(c.toLowerCase()));
    if (foundX) setXCol(foundX);
    if (foundY) setYCol(foundY);
  }, []);

  // File parsing (Client-side preview only)
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const f = acceptedFiles[0];
    if (!f) return;
    setFile(f);
    setParseError('');

    // We still parse client-side for column detection and preview
    Papa.parse(f, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true, // Be careful, backend might treat differently
      preview: 50, // Only parse first 50 rows for preview
      complete: (result) => {
        // cast error code to string to avoid lint error about strict types
        if (result.errors.length > 0 && (result.errors[0].code as string) !== 'TooManyErrors') {
             // actually just ignore errors for preview if we got data or if it's just 'TooManyErrors' which happens with preview: N
        }
        
        const data = result.data as FileData;
        const cols = result.meta.fields || [];
        
        if (cols.length === 0) {
             setParseError('Could not detect columns. Please ensure it\'s a valid CSV.');
             return;
        }

        setParsedData(data);
        setColumns(cols);
        autoDetect(cols);
      },
      error: () => setParseError('Failed to parse the file locally. Please check the format.'),
    });
  }, [autoDetect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    maxFiles: 1,
    maxSize: 50 * 1024 * 1024, // 50MB — matches backend MAX_UPLOAD_SIZE_MB
  });

  // Fetch CRS results
  useEffect(() => {
    if (debouncedSourceSearch) {
        api.searchCRS(debouncedSourceSearch).then(setSourceResults);
    } else {
        setSourceResults([]);
    }
  }, [debouncedSourceSearch]);

  useEffect(() => {
    if (debouncedTargetSearch) {
        api.searchCRS(debouncedTargetSearch).then(setTargetResults);
    } else {
        setTargetResults([]);
    }
  }, [debouncedTargetSearch]);


  // Run transformation via API
  const runTransform = useCallback(async () => {
    if (!file || !sourceCRS || !targetCRS || !xCol || !yCol) return;
    setProcessing(true);

    try {
        const result = await api.convertAndUpload(file, sourceCRS.code, targetCRS.code, xCol, yCol);
        // If backend returned CSV directly, parse it for preview
        if (result._csvText) {
          const parsed = Papa.parse(result._csvText, { header: true, skipEmptyLines: true, dynamicTyping: true });
          result.preview_data = (parsed.data as Record<string, unknown>[]).slice(0, 20);
          result.row_count = parsed.data.length;
        }
        setJobResult(result);
        if (result.status === 'COMPLETED') {
            setStep(3);
        } else {
            setParseError(`Conversion failed: ${result.error_message || 'Unknown error'}`);
        }
    } catch (e: any) {
        const errorMsg = e.message || 'Unknown error';
        if (errorMsg.includes('verify your email') || errorMsg.includes('email address')) {
            setParseError('Please verify your email address before converting files. Check your inbox for the verification link.');
        } else {
            setParseError(`Error: ${errorMsg}`);
        }
    } finally {
        setProcessing(false);
    }
  }, [file, xCol, yCol, sourceCRS, targetCRS]);

  // Download CSV
  const downloadCSV = useCallback(() => {
    if (!jobResult) return;
    if (jobResult._csvText) {
      const blob = new Blob([jobResult._csvText], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = jobResult.file_name.replace(/\.[^.]+$/, '') + '_converted.csv';
      a.click();
      URL.revokeObjectURL(url);
      return;
    }
    if (!jobResult.id || jobResult.id === -1) return;
    window.location.href = `http://localhost:8000/api/v1/convert/${jobResult.id}/download`;
  }, [jobResult]);

  // Map markers (first N points from preview data)
  const mapPoints = useMemo(() => {
    if (!jobResult?.preview_data || !targetCRS) return [];
    
    // Check if target is geographic (lat/lon) or we can't map it easily without re-projecting.
    // The backend returns the transformed data in the preview.
    // If targetCRS is NOT geographic (e.g. Projected), the output X/Y will be meters, not lat/lon.
    // Leaflet needs Lat/Lon.
    // Ideally, the backend should return WGS84 coordinates for the map preview specifically.
    // For now, checks if it looks like lat/lon (e.g. within -180/180 range roughly) or if target is known geographic.
    const isGeo = ['4326', '4269', '4258', '4167'].includes(targetCRS.code);
    
    if (!isGeo) return []; // Cannot show on map if not geographic

    // If geographic, outputY is Lat, outputX is Lon (usually)
    // The backend returns columns like "EPSG:4326_X" or similar.
    // We need to know the keys.
    // Based on backend: f"{target_crs}_X"
    
    const xKey = `${targetCRS.code}_X`;
    const yKey = `${targetCRS.code}_Y`;

    return jobResult.preview_data
      .slice(0, 100)
      .map((r, i) => {
        const lat = Number(r[yKey]);
        const lng = Number(r[xKey]);
        if (isNaN(lat) || isNaN(lng)) return null;
        return {
          lat,
          lng,
          row: i + 1,
          origX: r[xCol],
          origY: r[yCol],
          outX: lng.toFixed(6),
          outY: lat.toFixed(6),
        };
      })
      .filter(p => p !== null);
  }, [jobResult, targetCRS, xCol, yCol]);

  const resetAll = () => {
    setStep(1); setFile(null); setParsedData([]); setColumns([]); setParseError('');
    setSourceCRS(null); setTargetCRS(null); setXCol(''); setYCol('');
    setSourceSearch(''); setTargetSearch('');
    setJobResult(null);
  };

  const canProceedStep1 = file && columns.length > 0 && !parseError;
  const canProceedStep2 = sourceCRS && targetCRS && xCol && yCol && sourceCRS.code !== targetCRS.code;


  return (
    <main className="pt-20 pb-12 min-h-screen">
      <div className="container-max px-6">
        {/* Email Verification Banner */}
        {/* {user && !user.is_email_verified && (
          <div className="max-w-4xl mx-auto mb-6 animate-fade-in">
            <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 flex items-start gap-3">
              <Mail size={20} className="text-warning mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-warning mb-1">Email Verification Required</h3>
                <p className="text-sm text-surface-300">
                  Please verify your email address to start converting files. Check your inbox for the verification link or{' '}
                  <button
                    onClick={() => api.resendVerification(user.email)}
                    className="text-warning hover:text-warning/80 underline bg-transparent border-none cursor-pointer p-0 font-medium"
                  >
                    resend verification email
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        )} */}

        {/* Progress Bar */}
        <nav className="flex items-center justify-center gap-4 sm:gap-8 py-8" aria-label="Conversion steps">
          {[
            { n: 1, label: 'Upload', icon: Upload },
            { n: 2, label: 'Configure', icon: ArrowRightLeft },
            { n: 3, label: 'Results', icon: Download },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => s.n < step && setStep(s.n)}
                disabled={s.n > step}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all cursor-pointer bg-transparent
                  ${step === s.n ? 'border-primary-500 text-white shadow-lg shadow-primary-500/10' :
                    step > s.n ? 'border-success/30 text-success' :
                    'border-surface-700 text-surface-500'}`}
                aria-current={step === s.n ? 'step' : undefined}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
                  ${step === s.n ? 'bg-primary-500 text-white' :
                    step > s.n ? 'bg-success/20 text-success' :
                    'bg-surface-800 text-surface-500'}`}>
                  {step > s.n ? <CheckCircle size={14} /> : s.n}
                </div>
                <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
              </button>
              {i < 2 && <ChevronRight size={16} className="text-surface-700" />}
            </div>
          ))}
        </nav>

        {/* Step 1: Upload */}
        {step === 1 && (
          <section className="max-w-2xl mx-auto animate-fade-in" aria-label="File upload">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Upload Your File</h1>
              <p className="text-surface-400 text-sm">Drag and drop a CSV or Excel file containing your coordinate data</p>
            </div>

            {!file ? (
              <div
                {...getRootProps()}
                className={`glass-card p-12 text-center cursor-pointer transition-all ${isDragActive ? 'border-primary-400 bg-primary-500/5' : 'hover:border-primary-500/30'}`}
                id="upload-dropzone"
              >
                <input {...getInputProps()} />
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'rgba(99,102,241,0.1)' }}>
                  <Upload size={28} className="text-primary-400" />
                </div>
                <p className="text-surface-200 font-medium mb-2">
                  {isDragActive ? 'Drop your file here…' : 'Drag your file here or click to browse'}
                </p>
                <p className="text-xs text-surface-500">CSV, XLSX, XLS • Max 50 MB</p>
              </div>
            ) : (
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary-500/10">
                      <FileSpreadsheet size={20} className="text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{file.name}</p>
                      <p className="text-xs text-surface-500">{(file.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button onClick={() => { setFile(null); setParsedData([]); setColumns([]); }} className="p-2 text-surface-500 hover:text-danger bg-transparent border-none cursor-pointer rounded-lg hover:bg-danger/10" aria-label="Remove file">
                    <X size={18} />
                  </button>
                </div>

                {parseError ? (
                  <div className="p-3 rounded-lg text-sm text-danger border border-danger/30 bg-danger/10 flex items-center gap-2">
                    <AlertCircle size={16} /> {parseError}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-surface-800/50 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-surface-400">Rows detected (approx)</span>
                      <span className="text-white font-semibold">{parsedData.length === 50 ? '50+' : parsedData.length.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-surface-400">Columns</span>
                      <span className="text-white font-semibold">{columns.length}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-end mt-6">
              <button disabled={!canProceedStep1} onClick={() => setStep(2)} className="btn-primary" id="step1-continue">
                Continue to Configuration <ChevronRight size={18} />
              </button>
            </div>
          </section>
        )}

        {/* Step 2: Configure */}
        {step === 2 && (
          <section className="max-w-4xl mx-auto animate-fade-in" aria-label="Configuration">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-white mb-2">Configure Transformation</h1>
              <p className="text-surface-400 text-sm">Select your coordinate systems and map columns</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Source CRS */}
              <div className="glass-card p-6" style={{ position: 'relative', zIndex: showSourceDropdown ? 10 : 'auto' }}>
                <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4">Input CRS (What you have)</h3>
                <CRSSelector
                  label="Source Coordinate System"
                  value={sourceCRS}
                  search={sourceSearch}
                  onSearch={setSourceSearch}
                  results={sourceResults}
                  show={showSourceDropdown}
                  setShow={setShowSourceDropdown}
                  onSelect={setSourceCRS}
                  id="source-crs-search"
                />
              </div>

              {/* Target CRS */}
              <div className="glass-card p-6" style={{ position: 'relative', zIndex: showTargetDropdown ? 10 : 'auto' }}>
                <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4">Output CRS (What you need)</h3>
                <CRSSelector
                  label="Target Coordinate System"
                  value={targetCRS}
                  search={targetSearch}
                  onSearch={setTargetSearch}
                  results={targetResults}
                  show={showTargetDropdown}
                  setShow={setShowTargetDropdown}
                  onSelect={setTargetCRS}
                  id="target-crs-search"
                />
              </div>
            </div>

            {/* Validation messages */}
            {sourceCRS && targetCRS && sourceCRS.code === targetCRS.code && (
              <div className="mb-6 p-3 rounded-lg text-sm text-warning border border-warning/30 bg-warning/10 flex items-center gap-2">
                <AlertTriangle size={16} /> Source and target CRS are the same. Please select different systems.
              </div>
            )}
            
            {parseError && (
                 <div className="mb-6 p-3 rounded-lg text-sm text-danger border border-danger/30 bg-danger/10 flex items-center gap-2">
                    <AlertCircle size={16} /> {parseError}
                  </div>
            )}

            {/* Column Mapping */}
            <div className="glass-card p-6 mb-6">
              <h3 className="text-sm font-semibold text-surface-400 uppercase tracking-wider mb-4">Column Mapping</h3>
              <p className="text-sm text-surface-500 mb-4">Select which columns contain your X and Y coordinates</p>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="x-col-select" className="block text-sm font-medium text-surface-300 mb-2">X / Longitude / Easting</label>
                  <select id="x-col-select" value={xCol} onChange={e => setXCol(e.target.value)} className="input-field">
                    <option value="">Select column…</option>
                    {columns.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {xCol && parsedData.length > 0 && (
                    <p className="text-xs text-surface-500 mt-1.5">Preview: {parsedData.slice(0, 3).map(r => String(r[xCol])).join(', ')}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="y-col-select" className="block text-sm font-medium text-surface-300 mb-2">Y / Latitude / Northing</label>
                  <select id="y-col-select" value={yCol} onChange={e => setYCol(e.target.value)} className="input-field">
                    <option value="">Select column…</option>
                    {columns.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {yCol && parsedData.length > 0 && (
                    <p className="text-xs text-surface-500 mt-1.5">Preview: {parsedData.slice(0, 3).map(r => String(r[yCol])).join(', ')}</p>
                  )}
                </div>
              </div>
              {xCol && yCol && (
                <button
                  onClick={() => { const tmp = xCol; setXCol(yCol); setYCol(tmp); }}
                  className="mt-3 text-xs text-primary-400 hover:text-primary-300 bg-transparent border-none cursor-pointer flex items-center gap-1"
                >
                  <ArrowRightLeft size={12} /> Swap X/Y columns
                </button>
              )}
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="btn-secondary" id="step2-back">
                <ChevronLeft size={18} /> Back
              </button>
              <button disabled={!canProceedStep2 || processing} onClick={runTransform} className="btn-primary" id="step2-convert">
                {processing ? <><Loader2 size={18} className="animate-spin" /> Processing…</> : <>Start Conversion <ChevronRight size={18} /></>}
              </button>
            </div>
          </section>
        )}

        {/* Step 3: Results */}
        {step === 3 && jobResult && (
          <section className="max-w-5xl mx-auto animate-fade-in" aria-label="Results">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 bg-success/10">
                <CheckCircle size={28} className="text-success" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Conversion Complete!</h1>
              <p className="text-surface-400 text-sm">EPSG:{sourceCRS?.code} → EPSG:{targetCRS?.code}</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Rows', value: jobResult.row_count.toLocaleString(), color: 'text-white' },
                { label: 'Status', value: jobResult.status, color: 'text-success' },
                // { label: 'Errors', value: errorCount.toLocaleString(), color: errorCount > 0 ? 'text-danger' : 'text-surface-500' },
                // { label: 'Time', value: `${processingTime.toFixed(2)}s`, color: 'text-primary-400' },
              ].map(s => (
                <div key={s.label} className="glass-card p-4 text-center">
                  <p className="text-xs text-surface-500 mb-1">{s.label}</p>
                  <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-6 p-1 rounded-xl bg-surface-800 w-fit">
              {[
                { id: 'table' as const, label: 'Data Preview', icon: Table },
                mapPoints.length > 0 && { id: 'map' as const, label: 'Map View', icon: Map },
              ].filter((x): x is {id: 'table' | 'map', label: string, icon: any} => Boolean(x)).map(t => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border-none
                    ${activeTab === t.id ? 'bg-primary-500 text-white' : 'text-surface-400 bg-transparent hover:text-white'}`}
                  id={`tab-${t.id}`}
                >
                  <t.icon size={16} /> {t.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="glass-card p-6 mb-8">
              {activeTab === 'table' && jobResult.preview_data && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" id="results-table">
                    <thead>
                      <tr className="border-b border-surface-700">
                        <th className="text-left py-3 px-3 text-surface-400 font-medium">#</th>
                        {/* Only show a few columns for preview */}
                        {Object.keys(jobResult.preview_data[0] || {}).slice(0, 10).map(c => <th key={c} className="text-left py-3 px-3 text-surface-400 font-medium whitespace-nowrap">{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {jobResult.preview_data.map((r, i) => (
                        <tr key={i} className="border-b border-surface-800/50 hover:bg-surface-800/30">
                          <td className="py-2 px-3 text-surface-500">{i + 1}</td>
                          {Object.keys(jobResult.preview_data![0] || {}).slice(0, 10).map(c => <td key={c} className="py-2 px-3 text-surface-300 whitespace-nowrap">{String(r[c] ?? '')}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-xs text-surface-500 mt-3 text-center">Showing first {jobResult.preview_data.length} rows preview</p>
                </div>
              )}

              {activeTab === 'map' && mapPoints.length > 0 && (
                <div className="h-[400px] rounded-xl overflow-hidden" id="results-map">
                   <MapContainer center={[mapPoints[0]!.lat, mapPoints[0]!.lng]} zoom={6} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>' />
                      {mapPoints.map((p, i) => (
                        p && <Marker key={i} position={[p.lat, p.lng]}>
                          <Popup>
                            <div className="text-xs">
                              <p className="font-semibold">Row {p.row}</p>
                              <p>Original: {String(p.origX)}, {String(p.origY)}</p>
                              <p>Converted: {p.outX}, {p.outY}</p>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                </div>
              )}
            </div>

            {/* Download & Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={downloadCSV} className="btn-primary text-lg px-8 py-4" id="download-csv">
                <Download size={20} /> Download CSV
              </button>
              <button onClick={resetAll} className="btn-secondary text-lg px-8 py-4" id="convert-another">
                <RefreshCw size={20} /> Convert Another File
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
