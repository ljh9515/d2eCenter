'use client';

import { useState } from 'react';
import { ContactModal } from '@/components/common/ContactModal';

export function LeaderSection() {
  const faqs = [
  { q: 'GPS 데이터는 수집되나?', a: '아니다. 우리는 위치 정보를 수집하지 않는다. Tesla API를 통해 주행 거리와 시간만 기록하며, 개인의 이동 경로는 완전히 보호된다. 프라이버시 보호가 설계 원칙 입니다.' },
  { q: '보상은 어떻게 계산되나?', a: '주행 거리를 기반으로 실시간 계산됩니다. 각 km마다 기본 보상이 적립되며, 생태계 활동도에 따라 보너스가 추가된다. 모든 계산은 투명하게 공개하고 있습니다.' },
  { q: 'Tesla API 연동은 안전한가?', a: 'Tesla의 공식 API를 사용하며, 읽기 전용 권한으로만 데이터를 수집합니다.. 차량 제어나 개인정보 접근은 불가능하며, 모든 통신은 암호화 되어 있습니다.' },
  { q: '리더보드 순위는 어떻게 결정되나?', a: '주간 누적 주행 거리로 순위가 매겨진다. 차량 ID는 익명화되어 개인 식별이 불가능합니다. 매주 월요일에 순위가 초기화되고 새로운 주기가 시작됩니다.' },
  { q: '언제부터 보상을 받을 수 있나?', a: 'Tesla 연동 후 첫 주행부터 보상이 적립됩니다. 실시간으로 계산되며, 최소 주행 거리 는 정책을 참고해주세요.' }];

  const [open, setOpen] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="faq-section" data-screen-label="06 FAQ">
      <div className="section-head centered-tight">
 <div className="section-label" style={{ justifyContent: 'center' }}>06 / QUESTION</div>
        <h2 className="centered-tight-title faq-title">질문</h2>
        <p className="centered-tight-sub">D2E Live Data Center에 대해 궁금한 점들을 여기서 확인해보세요!</p>
      </div>

      <div className="faq-list">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className={'faq-item' + (isOpen ? ' open' : '')}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}>
                
                <span className="faq-q-text">{f.q}</span>
                <span className="faq-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                  </svg>
                </span>
              </button>
              {isOpen &&
              <div className="faq-a">
                  {f.a}
                </div>
              }
            </div>);

        })}
      </div>

      <div className="faq-more">
        <h3 className="faq-more-title">더 알아보기</h3>
        <p className="faq-more-desc">추가 질문이 있다면 언제든 아래의 공식 이메일로 연락 주십시요</p>
        <button type="button" className="faq-more-cta" onClick={() => setModalOpen(true)}>
          <span>문의</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
          </svg>
        </button>
      </div>

      {modalOpen && <ContactModal onClose={() => setModalOpen(false)} />}
    </section>);

}
