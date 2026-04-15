import React, { useState } from 'react';
import { CalendarCheck, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function Quote() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="animate-fade-in" style={{ padding: '3rem 0' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="h1-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>온라인 무료 견적 신청</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            자재비, 인건비, 기업 이윤을 명확히 분리한 100% 투명 견적을 제공해 드립니다. <br/>추가금 없는 공정위 표준 계약서를 사용합니다.
          </p>
        </div>

        <div className="grid-2">
          {/* Form */}
          <div className="glass-panel">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
                <CheckCircle2 color="var(--primary)" size={64} style={{ margin: '0 auto 1.5rem' }} />
                <h3 className="h3-title">견적 신청이 완료되었습니다!</h3>
                <p style={{ color: 'var(--text-muted)' }}>담당 전문 엔지니어가 24시간 이내에 연락드리겠습니다.</p>
                <button 
                  onClick={() => setSubmitted(false)} 
                  className="btn btn-outline"
                  style={{ marginTop: '2rem' }}
                >
                  새로 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>회사명/고객명 *</label>
                  <input required type="text" style={inputStyle} placeholder="담당자 성함을 입력해주세요" />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>연락처 *</label>
                  <input required type="tel" style={inputStyle} placeholder="010-0000-0000" />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>사무실 평수 (예: 15평) *</label>
                  <input required type="number" style={inputStyle} placeholder="대략적인 평수를 입력해주세요" />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 500 }}>인테리어 공사 여부</label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input type="radio" name="construction" required /> 신축 / 전체 리모델링
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input type="radio" name="construction" required /> 기존 공간 부분 시공
                    </label>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 500 }}>필요한 솔루션 (다중 선택 가능)</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
                    {['조명/전력 제어', '냉난방/온습도 관리', '보안/CCTV 연동', '출입통제 (스마트 도어락)', '실내 공기질 관리', '기타 옵션'].map((opt, i) => (
                      <label key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                        <input type="checkbox" /> {opt}
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '0.4rem', fontWeight: 500 }}>추가 문의 사항</label>
                  <textarea style={{ ...inputStyle, height: '100px', resize: 'vertical' }} placeholder="특별히 원하시는 브랜드나 장비 등 구체적인 요구사항이 있다면 적어주세요."></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                  무료 견적 요청하기
                </button>
              </form>
            )}
          </div>

          {/* SLA and SLA Info */}
          <div>
            <div className="glass-panel" style={{ marginBottom: '2rem', background: 'linear-gradient(to bottom right, rgba(10, 132, 255, 0.1), transparent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                <ShieldAlert color="var(--primary)" size={24} />
                <h3 className="h3-title" style={{ margin: 0 }}>유지관리 및 SLA 옵션</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                시스템 설치 이후의 관리가 더 중요합니다. 원하는 수준의 유지보수 서비스를 함께 선택해 보세요.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--text-muted)' }}>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.2rem' }}>기본 A/S (Basic)</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>1년 무상 원격 지원 및 하드웨어 결함 조치</p>
                </div>
                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.2rem' }}>정기 점검 (Pro)</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>월 1회 방문 점검, 센서 캘리브레이션 유지, 배터리 교체</p>
                </div>
                <div style={{ background: 'var(--bg-secondary)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #00F0FF' }}>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.2rem' }}>SLA 99.9% 보장 (Enterprise)</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>장애 발생 시 4시간 이내 현장 출동 보장, 실시간 관제 연동</p>
                </div>
              </div>
            </div>

            <div className="glass-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                <CalendarCheck color="#00F0FF" size={24} />
                <h4 style={{ fontWeight: 600, margin: 0 }}>투명한 공사 정책</h4>
              </div>
              <ul style={{ color: 'var(--text-muted)', fontSize: '0.9rem', paddingLeft: '1.5rem' }}>
                <li style={{ marginBottom: '0.5rem' }}>당일 추가금 절대 미요구 정책</li>
                <li style={{ marginBottom: '0.5rem' }}>공정거래위원회 약관에 기반한 표준 계약서 작성</li>
                <li>오차 없는 자재 명세서(BOM) 투명 공개</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.8rem 1rem',
  background: 'rgba(20, 20, 35, 0.5)',
  border: '1px solid var(--glass-border)',
  borderRadius: '8px',
  color: 'var(--text-main)',
  outline: 'none',
  transition: 'border-color 0.3s'
};
