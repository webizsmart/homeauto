import React from 'react';
import { ArrowRight, ShieldCheck, Zap, BarChart3, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ 
        height: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        position: 'relative',
        overflow: 'hidden' 
      }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100%',
          height: '100%',
          background: 'var(--gradient-glow)',
          zIndex: -1
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '800px' }} className="animate-fade-in">
            <div style={{ 
              display: 'inline-block', 
              padding: '0.4rem 1rem', 
              background: 'rgba(10, 132, 255, 0.1)', 
              border: '1px solid rgba(10, 132, 255, 0.3)',
              borderRadius: '20px',
              color: 'var(--primary)',
              fontWeight: 600,
              marginBottom: '1.5rem',
              fontSize: '0.9rem'
            }}>
              기술로 완성하는 업무 효율의 정점
            </div>
            <h1 className="h1-title" style={{ marginBottom: '1.5rem' }}>
              15평 사무실, <br />
              <span className="text-gradient">월 유지비 30% 절감</span>의 시작
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px' }}>
              신뢰할 수 있는 정보통신 전문 설계와 투명한 견적 시스템.
              인건비 절감, 에너지 효율화, 보안 강화까지 한 번에 해결하세요.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/quote" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                무료 견적 신청하기 <ArrowRight size={20} />
              </Link>
              <Link to="/solution" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                솔루션 자세히 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section bg-secondary">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="h2-title">핵심 이점 (Core Values)</h2>
            <p style={{ color: 'var(--text-muted)' }}>스마트 오피스 구축을 통해 얻을 수 있는 3가지 핵심 가치</p>
          </div>
          
          <div className="grid-3">
            {[
              { icon: <BarChart3 size={32} color="var(--primary)" />, title: '인건비 절감', desc: '무인 관리 솔루션과 자동화 시스템으로 불필요한 인건비를 최소화합니다.' },
              { icon: <Zap size={32} color="#00F0FF" />, title: '에너지 효율화', desc: '최적화된 냉난방 및 조명 스케줄링으로 관리비와 유지비를 줄입니다.' },
              { icon: <ShieldCheck size={32} color="#8A2BE2" />, title: '보안 강화', desc: '실시간 모니터링 및 출입 통제 통합 관리로 24시간 안전한 환경을 유지합니다.' }
            ].map((value, i) => (
              <div key={i} className="glass-panel" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{value.icon}</div>
                <h3 className="h3-title" style={{ marginBottom: '1rem' }}>{value.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="section">
        <div className="container">
          <div className="glass-panel" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div>
              <h2 className="h2-title" style={{ fontSize: '2rem' }}>신뢰할 수 있는 정보통신 전문 파트너</h2>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
                {['정보통신공사 설계업무 수행기준 100% 준수', '특급/고급 기술자 등 전문 엔지니어 프로젝트 직접 참여', '1,500만원 이상 공사 필수 실내건축공사업 면허 보유'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem' }}>
                    <CheckCircle color="var(--primary)" size={24} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div style={{ 
                background: 'linear-gradient(135deg, rgba(10, 132, 255, 0.2), rgba(0, 240, 255, 0.1))',
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid var(--primary)',
                boxShadow: '0 0 30px rgba(10, 132, 255, 0.3)'
              }}>
                <div style={{ textAlign: 'center', fontWeight: 'bold' }}>
                  <span style={{ fontSize: '2rem', display: 'block' }}>인증</span>
                  <span>전문 파트너</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
