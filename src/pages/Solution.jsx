import React from 'react';
import { Thermometer, Lightbulb, Lock, Check } from 'lucide-react';

export default function Solution() {
  const features = [
    {
      icon: <Thermometer size={40} color="var(--primary)" />,
      title: '냉난방/가스 관리',
      desc: '온도 및 습도 센서를 연동하여 최적의 환경을 유지. 자동 제어로 에너지 낭비를 방지합니다.',
      features: ['실내 온·습도 실시간 모니터링', '외기 온도 연동 자동 냉난방', '가스 밸브 원격 차단']
    },
    {
      icon: <Lightbulb size={40} color="#00F0FF" />,
      title: '조명/전력 자동화',
      desc: '네트워크 스위치와 스마트 플러그를 활용한 대기전력 차단 및 효율적인 스케줄 제어.',
      features: ['퇴근 시간 일괄 소등', '공간 사용 감지 지능형 조명', '기기별 전력 사용량 분석']
    },
    {
      icon: <Lock size={40} color="#8A2BE2" />,
      title: '보안/출입 통제',
      desc: '디지털 도어락, CCTV, 동작 감지 센서를 하나로 통합하여 24시간 안전을 보장합니다.',
      features: ['생체인식 및 모바일 출입 관리', '침입 감지 시 자동 알림', '고해상도 실시간 CCTV 모니터링']
    }
  ];

  return (
    <div className="animate-fade-in">
      <div style={{ textAlign: 'center', padding: '4rem 0', background: 'var(--bg-tertiary)' }}>
        <div className="container">
          <h1 className="h1-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>스마트 솔루션</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
            기능별 최적화된 모듈로 사무실에 딱 맞는 완전한 자동화를 구축합니다.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {features.map((item, i) => (
              <div key={i} className="glass-panel" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ marginBottom: '1.5rem' }}>{item.icon}</div>
                <h3 className="h3-title" style={{ marginBottom: '1rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{item.desc}</p>
                <ul style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {item.features.map((f, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                      <Check size={16} color="var(--primary)" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg-tertiary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 className="h2-title">플랫폼 비교 및 추천 가이드</h2>
            <p style={{ color: 'var(--text-muted)' }}>고객 환경과 기기 생태계에 맞는 최적의 플랫폼을 제안합니다.</p>
          </div>
          
          <div className="grid-2">
            <div className="glass-panel" style={{ borderTop: '4px solid #1428A0' }}>
              <h3 className="h3-title" style={{ color: '#1428A0', marginBottom: '0.5rem' }}>삼성 SmartThings 추천</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>광범위한 기기 호환성과 강력한 자동화 기능</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#1428A0" size={20} style={{ marginTop: '3px' }}/>
                  <span>다양한 써드파티 IoT 기기를 종합적으로 구성해야 하는 환경</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#1428A0" size={20} style={{ marginTop: '3px' }}/>
                  <span>갤럭시 생태계 기반의 모바일 제어가 익숙한 고객</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#1428A0" size={20} style={{ marginTop: '3px' }}/>
                  <span>Matter(매터) 표준 기기를 적극 도입하려는 사업장</span>
                </li>
              </ul>
            </div>

            <div className="glass-panel" style={{ borderTop: '4px solid #A50034' }}>
              <h3 className="h3-title" style={{ color: '#A50034', marginBottom: '0.5rem' }}>LG ThinQ 추천</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>가전 중심의 프리미엄 경험과 딥 디바이스 케어</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#A50034" size={20} style={{ marginTop: '3px' }}/>
                  <span>상업용 냉난방기(시스템 에어컨) 등 이미 LG 가전이 주축인 환경</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#A50034" size={20} style={{ marginTop: '3px' }}/>
                  <span>에너지 모니터링 및 가전 제품 유지보수 스케줄 관리가 중요한 곳</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                  <Check color="#A50034" size={20} style={{ marginTop: '3px' }}/>
                  <span>세심한 공기질 관리 솔루션이 필요한 프랜차이즈 및 서비스 공간</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
