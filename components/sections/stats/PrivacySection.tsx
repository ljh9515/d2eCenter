'use client';



export function PrivacySection() {
  return (
    <section className="privacy-section" data-screen-label="09 Privacy">
      <div className="privacy-wrap">
        <h2 className="privacy-title">프라이버시와 기술 투명성</h2>
        <div className="privacy-body">
          <p>D2E Live Data Center는 사용자 프라이버시 보호를 최우선 원칙으로 설계되었습니다.
 본 시스템은 GPS 및 위치 정보를 수집하지 않으며, Tesla 공식 API를 통해 주행 거리 및 시간 등 최소한의 데이터만을 활용합니다. 또한 모든 차량 ID는 익명화 처리되어 개인을 식별할 수 없도록 구성되어 있습니다.

          </p>
          <p>
            Tesla API 연동은 공식 인터페이스를 기반으로 하며, 읽기 전용 권한으로만 작동합니다. 이에 따라 차량 제어 또는 개인정보 접근은 기술적으로 차단되어 있습니다. 모든 데이터는 암호화된 방식으로 전송되며, 정기적인 보안 점검을 통해 안정성을 유지하고 있습니다.
          </p>
          <p>
            보상 관련 데이터는 블록체인에 기록되어 위변조가 불가능하며, 사용자는 언제든지 자신의 거래 내역을 직접 확인할 수 있습니다. 또한 생태계 내 주요 활동은 투명하게 공개됩니다. 서비스는 관련 개인정보 보호 법규를 준수하며, 사용자 동의 없이 제3자에게 데이터를 제공하지 않습니다.
          </p>
          <p>
            D2E Live Data Center는 ‘최소한의 데이터 수집’과 ‘최대한의 투명성’을 핵심 원칙으로 운영됩니다. 사용자는 자신의 데이터에 대한 통제권을 가지며, 필요 시 언제든지 연동을 해제할 수 있습니다.
            앞으로도 신뢰할 수 있는 데이터 환경을 제공하기 위해 지속적으로 노력하겠습니다.
          </p>
        </div>
      </div>
    </section>);

}
