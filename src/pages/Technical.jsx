import React from 'react';
import { Network, Database, Layers, ArrowRight } from 'lucide-react';

export default function Technical() {
  const steps = [
    { title: '현장 조사', desc: '공간 구조 및 네트워크 환경 실측' },
    { title: '기본 설계', desc: '솔루션 컨셉 및 예산 수립' },
    { title: '실시 설계', desc: '상세 도면, 공사 계획서 작성' },
    { title: '시공/구축', desc: '표준 시방서에 따른 안전 시공' },
    { title: '시스템 연동', desc: '플랫폼 세팅 및 센서 캘리브레이션' },
    { title: '결과 보고', desc: '운영 매뉴얼 및 준공 도서 인도' }
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ textAlign: 'center', padding: '4rem 0', background: 'var(--bg-tertiary)' }}>
        <div className="container">
          <h1 className="h1-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>전문 설계 및 시공</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
            입증된 체계적인 프로세스와 최고 수준의 보안 아키텍처.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="h2-title">표준 공정 6단계</h2>
            <p style={{ color: 'var(--text-muted)' }}>초기 진단부터 구축까지 철저한 시스템화</p>
          </div>
          
          <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: 0, 
              width: '100%', 
              height: '2px', 
              background: 'var(--glass-border)',
              zIndex: 1,
              display: window.innerWidth > 768 ? 'block' : 'none'
            }}></div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', 
              gap: '1.5rem',
              position: 'relative',
              zIndex: 2
            }}>
              {steps.map((step, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div style={{ 
                    width: '60px', 
                    height: '60px', 
                    borderRadius: '50%', 
                    background: 'var(--bg-color)',
                    border: '2px solid var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    margin: '0 auto 1rem',
                    color: 'var(--primary)',
                    boxShadow: '0 0 15px rgba(10, 132, 255, 0.2)'
                  }}>
                    {idx + 1}
                  </div>
                  <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{step.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-tertiary)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="h2-title">설계 도서 기반 시공</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
                주먹구구식 공사가 아닙니다. 공사 계획서, 상세 설계 도면, 구체적인 시방서 등 전문 문서에 기반하여 체계적이고 오차 없는 정보통신 공사를 진행합니다.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'var(--glass-bg)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <Layers color="var(--primary)" />
                  <span>현장 실측 기반 맞춤형 IoT 도면 작성</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', background: 'var(--glass-bg)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <Layers color="var(--primary)" />
                  <span>정보통신공사 면허 보유자의 시방서 검토</span>
                </li>
              </ul>
            </div>
            
            <div className="glass-panel" style={{ background: 'linear-gradient(145deg, rgba(20,20,35,0.8), rgba(10,10,20,0.9))' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <Database color="#00F0FF" size={28} />
                <h3 className="h3-title" style={{ margin: 0 }}>첨단 보안 및 표준 기술</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                오피스 자동화에서 가장 중요한 것은 데이터 프라이버시 감청 및 해킹 방지입니다.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ fontWeight: 600, color: '#fff', marginBottom: '0.3rem' }}>블록체인 분산 신원 증명 (DAC)</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>인증되지 않은 기기의 네트워크 접근을 원천 차단하여 기업 내부 정보를 보호합니다.</p>
                </div>
                <div>
                  <h4 style={{ fontWeight: 600, color: '#fff', marginBottom: '0.3rem' }}>에지 컴퓨팅 기술</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>모든 데이터가 클라우드로 가지 않고 로컬 에지 허브에서 1차 처리되어 네트워크 부하 최소화 및 보안성을 극대화합니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
