import React, { useState, useEffect } from 'react';
import { 
  getSavedSupabaseConfig, 
  saveSupabaseConfig, 
  testSupabaseConnection, 
  resetSupabaseClient,
  SUPABASE_SQL_SCHEMA 
} from '../lib/supabase';
import { Database, CheckCircle2, Copy, X, AlertCircle, RefreshCw, Key, Link2, Code2 } from 'lucide-react';

interface SupabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectionSuccess: () => void;
}

export const SupabaseModal: React.FC<SupabaseModalProps> = ({
  isOpen,
  onClose,
  onConnectionSuccess
}) => {
  const [url, setUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const cfg = getSavedSupabaseConfig();
      setUrl(cfg.url);
      setAnonKey(cfg.anonKey);
      setTestResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTestAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsTesting(true);
    setTestResult(null);

    const cleanUrl = url.trim();
    const cleanKey = anonKey.trim();

    if (!cleanUrl || !cleanKey) {
      setTestResult({
        success: false,
        message: 'Project URL과 Anon Key를 모두 입력해 주세요.'
      });
      setIsTesting(false);
      return;
    }

    const ok = await testSupabaseConnection(cleanUrl, cleanKey);
    setIsTesting(false);

    if (ok) {
      saveSupabaseConfig({ url: cleanUrl, anonKey: cleanKey });
      resetSupabaseClient();
      setTestResult({
        success: true,
        message: 'Supabase 연동 및 저장 완료! 설정을 반영합니다.'
      });
      onConnectionSuccess();
      setTimeout(() => {
        onClose();
      }, 1200);
    } else {
      setTestResult({
        success: false,
        message: '연동 실패: URL 또는 Key를 확인해 주세요. (SQL 스키마 생성 여부도 확인 필요)'
      });
    }
  };

  const copySqlScript = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white border-4 border-[#76D7EA] rounded-[32px] shadow-[8px_8px_0_rgba(0,96,100,0.2)] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 bg-white p-2 rounded-full border-2 border-slate-200 shadow-2xs transition-transform hover:scale-110"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 border-b-2 border-[#B2EBF2] pb-4">
          <div className="w-12 h-12 rounded-2xl bg-[#006064] text-white flex items-center justify-center shadow-md text-2xl font-jua">
            ⚡
          </div>
          <div>
            <h2 className="font-black text-2xl text-[#006064] flex items-center gap-2 font-jua">
              Supabase 연동 & 데이터베이스 설정
            </h2>
            <p className="text-xs text-slate-600 font-sans">
              응답 데이터를 클라우드 데이터베이스에 실시간으로 저장 및 동기화합니다.
            </p>
          </div>
        </div>

        {/* Form Inputs */}
        <form onSubmit={handleTestAndSave} className="space-y-4 mb-6">
          <div>
            <label className="block font-black text-sm text-[#006064] mb-1 flex items-center gap-1.5 font-jua">
              <Link2 className="w-4 h-4 text-[#00897B]" />
              Supabase Project URL
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://your-project.supabase.co"
              className="w-full px-4 py-2.5 rounded-xl border-2 border-[#76D7EA] bg-white text-sm focus:outline-none focus:border-[#00897B] font-mono shadow-2xs"
            />
          </div>

          <div>
            <label className="block font-black text-sm text-[#006064] mb-1 flex items-center gap-1.5 font-jua">
              <Key className="w-4 h-4 text-[#00897B]" />
              Supabase Anon Public Key
            </label>
            <input
              type="password"
              value={anonKey}
              onChange={(e) => setAnonKey(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className="w-full px-4 py-2.5 rounded-xl border-2 border-[#76D7EA] bg-white text-sm focus:outline-none focus:border-[#00897B] font-mono shadow-2xs"
            />
          </div>

          {/* Test Status Feedback Message */}
          {testResult && (
            <div className={`p-3 rounded-xl text-xs font-bold font-jua flex items-center gap-2 ${
              testResult.success 
                ? 'bg-emerald-100 text-emerald-900 border-2 border-emerald-300' 
                : 'bg-rose-100 text-rose-900 border-2 border-rose-300'
            }`}>
              {testResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" /> : <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />}
              <span>{testResult.message}</span>
            </div>
          )}

          <div className="flex gap-2 justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-white text-slate-700 border-b-4 border-slate-300 hover:bg-slate-100 font-jua"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isTesting}
              className="btn-pop-emerald px-6 py-2.5 rounded-full text-xs font-black flex items-center gap-1.5 disabled:opacity-50 font-jua shadow-[0_4px_0_#00695C]"
            >
              {isTesting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>연동 테스트 중...</span>
                </>
              ) : (
                <>
                  <Database className="w-4 h-4" />
                  <span>연동 및 설정 저장</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* SQL Schema Code Copy Section */}
        <div className="border-t-2 border-dashed border-[#76D7EA] pt-4 mt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#006064]" />
              <h3 className="font-black text-sm text-[#006064] font-jua">
                Supabase SQL Editor 테이블 생성 구문
              </h3>
            </div>
            <button
              onClick={copySqlScript}
              className="px-3.5 py-1.5 bg-[#00897B] hover:bg-[#00695C] text-white rounded-full text-xs font-bold font-jua flex items-center gap-1 transition-all shadow-2xs border-b-2 border-[#004D40]"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedSql ? '복사 완료! 📋' : 'SQL 복사하기'}</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-600 mb-2 font-sans">
            * Supabase 대시보드 ➔ <strong>SQL Editor</strong>에서 아래 구문을 붙여넣고 <strong>RUN</strong>을 누르면 <code className="bg-[#FFF9C4] px-1 rounded border border-[#FBC02D]/40">dilemmas</code>와 <code className="bg-[#FFF9C4] px-1 rounded border border-[#FBC02D]/40">responses</code> 테이블이 자동 생성됩니다.
          </p>
          <pre className="bg-slate-900 text-teal-300 text-[11px] font-mono p-3 rounded-2xl overflow-x-auto max-h-40 border-2 border-slate-700">
            {SUPABASE_SQL_SCHEMA}
          </pre>
        </div>

      </div>
    </div>
  );
};
