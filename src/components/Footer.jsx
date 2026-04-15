import React from 'react';
import { Cpu, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ 
      background: 'var(--bg-tertiary)', 
      padding: '4rem 0 2rem',
      borderTop: '1px solid var(--glass-border)',
      marginTop: '6rem'
    }}>
      <div className="container">
        <div className="grid-4" style={{ marginBottom: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', marginBottom: '1rem' }}>
              <Cpu color="var(--primary)" size={28} />
              <span>Smart<span className="text-gradient">Office</span></span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              기술로 완성하는 업무 효율의 정점. 신뢰할 수 있는 정보통신 전문 설계와 투명한 견적 시스템.
            </p>
          </div>
          
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>주요 링크</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><Link to="/solution" style={{ color: 'var(--text-muted)' }}>스마트 오피스 솔루션</Link></li>
              <li><Link to="/technical" style={{ color: 'var(--text-muted)' }}>전문 설계 및 시공</Link></li>
              <li><Link to="/quote" style={{ color: 'var(--text-muted)' }}>무료 견적 신청</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>고객 지원</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><span style={{ color: 'var(--text-muted)' }}>유지관리 SLA</span></li>
              <li><span style={{ color: 'var(--text-muted)' }}>A/S 정책 안내</span></li>
              <li><span style={{ color: 'var(--text-muted)' }}>개인정보처리방침</span></li>
            </ul>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>연락처 정보</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-muted)' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={16} /> 1588-XXXX</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16} /> contact@smartoffice.com</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> 서울특별시 강남구 테헤란로 123</li>
            </ul>
          </div>
        </div>
        
        <div style={{ 
          borderTop: '1px solid var(--glass-border)', 
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
          textAlign: 'center'
        }}>
          <p>상호명: (주)스마트오피스 | 대표자: 홍길동 | 사업자등록번호: 123-45-67890</p>
          <p>정보통신공사 면허번호: 제123456호 | 실내건축공사업 면허: 제654321호</p>
          <p style={{ marginTop: '1rem' }}>&copy; 2026 SmartOffice Automation. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
