/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useId, useRef, useState } from 'react';

const CAT = '/assets/aistudio/image_1c78ead2.png';

interface UserInfo {
  age: string;
  gender: 'Nam' | 'Nữ';
  inc: number;
  job: string;
  dep: string;
}

type ChatItem =
  | { id: number; type: 'bot'; html: React.ReactNode; soft?: boolean; docs?: boolean }
  | { id: number; type: 'me'; text: string }
  | { id: number; type: 'typing' }
  | { id: number; type: 'lookup' }
  | { id: number; type: 'journey'; info?: UserInfo };

const ICON_DOC = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M8 8h8M8 12h8M8 16h8" />
  </svg>
);

function LookupCard({
  onScrollToNode,
  onFoundComplete,
  onNotFoundComplete,
}: {
  onScrollToNode: (node: HTMLElement | null) => void;
  onFoundComplete: () => void;
  onNotFoundComplete: (info: UserInfo) => void;
}) {
  const radioName = useId();
  const cardRef = useRef<HTMLDivElement>(null);
  const queryInputRef = useRef<HTMLInputElement>(null);
  const ageInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<'sdt' | 'cccd'>('sdt');
  const [query, setQuery] = useState('');
  const [panelState, setPanelState] = useState<'form' | 'found' | 'nf'>('form');

  // Not-found form state
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Nam' | 'Nữ' | ''>('');
  const [inc, setInc] = useState('');
  const [job, setJob] = useState('');
  const [dep, setDep] = useState('');
  const [done, setDone] = useState(false);
  const [missField, setMissField] = useState<string | null>(null);

  useEffect(() => {
    onScrollToNode(cardRef.current);
    const t = setTimeout(() => queryInputRef.current?.focus(), 350);
    return () => clearTimeout(t);
  }, []);

  const handleModeChange = (nextMode: 'sdt' | 'cccd') => {
    setMode(nextMode);
    setTimeout(() => queryInputRef.current?.focus(), 0);
  };

  const handleSearch = () => {
    const v = query.replace(/\s/g, '');
    if (!v) {
      queryInputRef.current?.focus();
      return;
    }
    const isNf = mode === 'cccd' ? v === '027304006669' : v === '0984246822';
    if (isNf) {
      setPanelState('nf');
      onScrollToNode(cardRef.current);
      setTimeout(() => ageInputRef.current?.focus(), 350);
    } else {
      setPanelState('found');
      onScrollToNode(cardRef.current);
      onFoundComplete();
    }
  };

  const triggerMiss = (field: string) => {
    setMissField(field);
    setTimeout(() => setMissField(null), 900);
  };

  const handleConfirm = () => {
    if (done) return;
    if (!age.trim()) {
      ageInputRef.current?.focus();
      triggerMiss('age');
      return;
    }
    if (!gender) {
      triggerMiss('gender');
      return;
    }
    if (!inc.trim()) {
      cardRef.current?.querySelector<HTMLInputElement>('[data-k="inc"]')?.focus();
      triggerMiss('inc');
      return;
    }
    if (!job) {
      cardRef.current?.querySelector<HTMLSelectElement>('[data-k="job"]')?.focus();
      triggerMiss('job');
      return;
    }
    if (!dep.trim()) {
      cardRef.current?.querySelector<HTMLInputElement>('[data-k="dep"]')?.focus();
      triggerMiss('dep');
      return;
    }

    setDone(true);
    onNotFoundComplete({
      age: age.trim(),
      gender,
      inc: Number(inc.replace(/\D/g, '')),
      job,
      dep: dep.trim(),
    });
  };

  return (
    <div className="card" ref={cardRef}>
      <div className="card-h">
        <div className="ic">{ICON_DOC}</div>
        <h2>Tra cứu khách hàng</h2>
      </div>

      {panelState === 'form' && (
        <div className="panel form">
          <h3>Tra cứu khách hàng</h3>
          <div className="radios">
            <label className={`radio ${mode === 'sdt' ? 'on' : ''}`}>
              <input
                type="radio"
                name={radioName}
                value="sdt"
                checked={mode === 'sdt'}
                onChange={() => handleModeChange('sdt')}
              />{' '}
              Số điện thoại
            </label>
            <label className={`radio ${mode === 'cccd' ? 'on' : ''}`}>
              <input
                type="radio"
                name={radioName}
                value="cccd"
                checked={mode === 'cccd'}
                onChange={() => handleModeChange('cccd')}
              />{' '}
              CCCD
            </label>
          </div>
          <label className="f">
            <span className="lb">{mode === 'cccd' ? 'CCCD' : 'Số điện thoại'}</span> <em>*</em>
          </label>
          <input
            ref={queryInputRef}
            className="inp q"
            placeholder={mode === 'cccd' ? 'Nhập CCCD khách hàng' : 'Nhập SĐT khách hàng'}
            inputMode="numeric"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSearch();
            }}
          />
          <button className="btn" onClick={handleSearch}>
            Tra cứu
          </button>
        </div>
      )}

      {panelState === 'found' && (
        <div className="panel found">
          <h3>Đã tìm thấy khách hàng</h3>
          <div className="grid">
            <div className="cell">
              <small>Hồ sơ</small>Đã tìm thấy khách hàng
            </div>
            <div className="cell">
              <small>CIF</small>••••-001
            </div>
            <div className="cell">
              <small>Họ tên</small>Nguyễn Mạnh Huy
            </div>
            <div className="cell">
              <small>Tuổi</small>35
            </div>
            <div className="cell">
              <small>Giới tính</small>Nam
            </div>
            <div className="cell">
              <small>Thu nhập</small>9 triệu
            </div>
            <div className="cell">
              <small>Nghề nghiệp</small>Nhân viên bán hàng
            </div>
            <div className="cell">
              <small>Số người phụ thuộc</small>3
            </div>
            <div className="cell full">
              <small>Khoản vay</small>
              <div className="grid mt-6px">
                <div className="cell">
                  <small>Gói vay</small>CIMB VCVP Xe máy CPV ưu đãi
                </div>
                <div className="cell">
                  <small>GTKV</small>15.000.000đ
                </div>
              </div>
            </div>
            <div className="cell full">
              <small>BH bán kèm</small>BH sức khỏe người vay
            </div>
          </div>
        </div>
      )}

      {panelState === 'nf' && (
        <div className="panel nf">
          <h3 className="nf-t">Không tìm thấy mã CIF, vui lòng nhập thông tin khách hàng</h3>
          <div className="grid">
            <div className={`cell ${missField === 'age' ? 'miss' : ''}`}>
              <small>Độ tuổi</small>
              <input
                ref={ageInputRef}
                className="fi"
                data-k="age"
                inputMode="numeric"
                disabled={done}
                value={age}
                onChange={(e) => setAge(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <div className={`cell ${missField === 'gender' ? 'miss' : ''}`}>
              <small>Giới tính</small>
              <div className="seg">
                <button
                  type="button"
                  data-g="Nam"
                  className={gender === 'Nam' ? 'on' : ''}
                  disabled={done}
                  onClick={() => setGender('Nam')}
                >
                  Nam
                </button>
                <button
                  type="button"
                  data-g="Nữ"
                  className={gender === 'Nữ' ? 'on' : ''}
                  disabled={done}
                  onClick={() => setGender('Nữ')}
                >
                  Nữ
                </button>
              </div>
            </div>
            <div className={`cell ${missField === 'inc' ? 'miss' : ''}`}>
              <small>Thu nhập (đồng)</small>
              <div className="inc-wrap">
                <input
                  className="fi"
                  data-k="inc"
                  inputMode="numeric"
                  disabled={done}
                  value={inc}
                  onChange={(e) => {
                    const d = e.target.value.replace(/\D/g, '');
                    setInc(d ? Number(d).toLocaleString('en-US') : '');
                  }}
                />
                <span className="inc-unit">đ</span>
              </div>
            </div>
            <div className={`cell ${missField === 'job' ? 'miss' : ''}`}>
              <small>Nghề nghiệp</small>
              <select
                className="fi"
                data-k="job"
                disabled={done}
                value={job}
                onChange={(e) => setJob(e.target.value)}
              >
                <option value="">Chọn nghề nghiệp</option>
                <option value="Lao động tự do">Lao động tự do</option>
                <option value="Làm công ăn lương">Làm công ăn lương</option>
                <option value="Tự kinh doanh">Tự kinh doanh</option>
              </select>
            </div>
            <div className={`cell ${missField === 'dep' ? 'miss' : ''}`}>
              <small>Số người phụ thuộc</small>
              <input
                className="fi"
                data-k="dep"
                inputMode="numeric"
                disabled={done}
                value={dep}
                onChange={(e) => setDep(e.target.value.replace(/\D/g, ''))}
              />
            </div>
          </div>
          {!done && (
            <button className="btn" onClick={handleConfirm}>
              Xác nhận
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function JourneyCard({
  info,
  scrollerRef,
  onScrollToNode,
}: {
  info?: UserInfo;
  scrollerRef: React.RefObject<HTMLDivElement | null>;
  onScrollToNode: (node: HTMLElement | null) => void;
}) {
  const jrRef = useRef<HTMLDivElement>(null);
  const s3Ref = useRef<HTMLDivElement>(null);
  const s4Ref = useRef<HTMLDivElement>(null);

  const [step3Open, setStep3Open] = useState(false);
  const [step4Open, setStep4Open] = useState(false);

  useEffect(() => {
    onScrollToNode(jrRef.current);
  }, []);

  const female = info && info.gender === 'Nữ';
  const t = (text: string) =>
    female ? text.replace(/(^|[\s(])anh(?=[\s,.?]|$)/g, '$1chị') : text;

  const incStr = info
    ? info.inc % 1e6 === 0
      ? info.inc / 1e6 + ' triệu'
      : info.inc.toLocaleString('en-US') + 'đ'
    : '';

  const jumpToStep = (step: number) => {
    if (step === 3 && !step3Open) return;
    if (step === 4 && !step4Open) return;
    const target = jrRef.current?.querySelector<HTMLElement>(`#s${step}`);
    const scroller = scrollerRef.current;
    if (target && scroller) {
      scroller.scrollTo({
        top:
          target.getBoundingClientRect().top -
          scroller.getBoundingClientRect().top +
          scroller.scrollTop -
          52,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="jr" ref={jrRef}>
      <div className="jr-h">
        <b>Hành trình tư vấn{info ? '' : ' · Nguyễn Mạnh Huy'}</b>
        <div>
          PK3 – Phụ huynh căn cơ nhiều mối lo · Đi từ nhu cầu, sản phẩm đến sau cùng
        </div>
      </div>

      <div className="steps">
        <button onClick={() => jumpToStep(1)}>
          <span className="n">1</span>Hiểu khách
        </button>
        <button onClick={() => jumpToStep(2)}>
          <span className="n">2</span>Khơi gợi nỗi lo
        </button>
        <button className={step3Open ? '' : 'off'} onClick={() => jumpToStep(3)}>
          <span className="n">3</span>Tóm tắt, xin phép
        </button>
        <button className={step4Open ? '' : 'off'} onClick={() => jumpToStep(4)}>
          <span className="n">4</span>Giải pháp
        </button>
      </div>

      <div className="st" id="s1">
        <span className="n">1</span>
        <div className="body">
          <h4>Hiểu khách trước khi nói</h4>
          <div className="tags">
            {info ? (
              <>
                <span className="tag">
                  {info.age} tuổi · {info.job}
                </span>
                <span className="tag">{incStr}/tháng</span>
                <span className="tag">{info.dep} người phụ thuộc</span>
              </>
            ) : (
              <>
                <span className="tag">35 tuổi · Nhân viên bán hàng</span>
                <span className="tag">9 triệu/tháng</span>
                <span className="tag">3 người phụ thuộc</span>
              </>
            )}
          </div>
          {!info && (
            <div className="tags">
              <span className="tag amb">
                Đang có BH sức khỏe người vay: bảo vệ khoản vay, chưa bảo vệ thu nhập gia đình
              </span>
            </div>
          )}
          <div className="say">
            <b>CVKD:</b>{' '}
            {t(
              'Em xin phép hỏi thêm một chút về sức khỏe của gia đình mình nhé. Với anh, điều quan trọng nhất là có khoản hỗ trợ khi bản thân phải nằm viện, hay khi người thân trong nhà gặp vấn đề sức khỏe ạ?'
            )}
          </div>
        </div>
      </div>

      <div className="st" id="s2">
        <span className="n">2</span>
        <div className="body">
          <h4>Hỏi để khách tự nói ra nỗi lo</h4>
          <div className="say">
            <b>CVKD:</b>{' '}
            {t(
              'Nếu chẳng may anh phải nghỉ làm vài ngày để điều trị, thu nhập gia đình có bị ảnh hưởng nhiều không ạ? Các khoản cho các bé vẫn phải duy trì.'
            )}
          </div>
          <div className="say">
            <b>CVKD:</b>{' '}
            {t('Ngoài BHYT, anh đã có khoản dự phòng nào khi nằm viện chưa ạ?')}
          </div>
          <div className="lbl">Khách lo nhất điều gì? (chọn theo câu trả lời)</div>
          <div className="chips worry">
            <button
              className={`chip on ${step3Open ? 'sel' : ''}`}
              data-w="1"
              onClick={() => {
                if (step3Open) return;
                setStep3Open(true);
                setTimeout(() => onScrollToNode(s3Ref.current), 0);
              }}
            >
              Nghỉ làm, hụt thu nhập
            </button>
            <button className="chip">Con hoặc bố mẹ nằm viện</button>
            <button className="chip">Phần viện phí tự chi trả</button>
          </div>
        </div>
      </div>

      {step3Open && (
        <div className="st" id="s3" ref={s3Ref}>
          <span className="n">3</span>
          <div className="body">
            <h4>Tóm tắt nhu cầu, xin phép tư vấn</h4>
            <div className="say">
              <b>CVKD:</b>{' '}
              {t(
                'Em nhắc lại xem em hiểu đúng chưa ạ: gia đình mình đã có BHYT, nhưng anh lo nếu phải nằm viện thì nghỉ làm, thu nhập và chi tiêu cho các bé bị ảnh hưởng. Nếu đúng vậy, em xin giới thiệu một giải pháp tập trung đúng vào điều này, không dàn trải ạ.'
              )}
            </div>
            <div className="tags mt-8px">
              <button
                className={`tag ambs chip on fs-13 ${step4Open ? 'no-ptr' : ''}`}
                id="agree"
                onClick={() => {
                  if (step4Open) return;
                  setStep4Open(true);
                  setTimeout(() => onScrollToNode(s4Ref.current), 0);
                }}
              >
                Chỉ sang bước 4 khi khách đồng ý
              </button>
            </div>
          </div>
        </div>
      )}

      {step4Open && (
        <div className="st" id="s4" ref={s4Ref}>
          <span className="n">4</span>
          <div className="body">
            <h4>Giải pháp đúng nỗi lo, phí nói sau cùng</h4>
            <div className="sugg">Gợi ý: TCTN – Trợ cấp thu nhập NNX</div>
            <div className="bt">
              <table>
                <tbody>
                  <tr>
                    <th>Nỗi lo khách đã xác nhận</th>
                    <th>Quyền lợi nên nhấn (chọn 2, không đọc hết)</th>
                  </tr>
                  <tr>
                    <td>Nằm viện do bệnh, mất thu nhập</td>
                    <td>
                      <b>300.000đ/ngày, tối đa 10 ngày/HĐ</b>
                    </td>
                  </tr>
                  <tr>
                    <td>Nằm viện do tai nạn</td>
                    <td>
                      <b>500.000đ/ngày, tối đa 10 ngày/HĐ</b>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="note">
              {t(
                'Nếu anh nằm viện do bệnh 5 ngày, đủ điều kiện: 300.000đ × 5 = '
              )}
              <b>1.500.000đ</b>
              {t(
                '. Đây là khoản trợ cấp theo hợp đồng, không phải hoàn lại viện phí, anh dùng linh hoạt cho sinh hoạt khi nghỉ làm.'
              )}
            </div>
            <div className="fee">
              Khi khách thấy phù hợp mới nói phí:{' '}
              <b>510.000đ/6 tháng, khoảng 85.000đ/tháng</b>
            </div>
            <div className="chips">
              <span className="chip sq">Đã có BHYT</span>
              <span className="chip sq">Phí hơi cao</span>
              <span className="chip sq">Để suy nghĩ thêm</span>
            </div>
          </div>
        </div>
      )}

      <div className="src" />
    </div>
  );
}

export default function App() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const msgRef = useRef<HTMLInputElement>(null);
  const sidRef = useRef(0);
  const nextIdRef = useRef(1);
  const lastTopRef = useRef(0);
  const awaitingRef = useRef<'incident' | null>(null);
  const claimBusyRef = useRef(false);

  const [mini, setMini] = useState(false);
  const [msgText, setMsgText] = useState('');
  const [chipsDone, setChipsDone] = useState(false);
  const [items, setItems] = useState<ChatItem[]>(() => [
    {
      id: 0,
      type: 'bot',
      soft: true,
      html: (
        <>
          Xin chào bạn!
          <br />
          Mình là Mèo bảo hiểm của F88.
          <br />
          Bấm dấu + để tra cứu bằng SĐT hoặc CCCD. Mình sẽ giúp bạn tư vấn sản phẩm phù hợp.
        </>
      ),
    },
  ]);

  const genId = () => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    return id;
  };

  const toBottom = () => {
    setTimeout(() => {
      const s = scrollerRef.current;
      if (s) s.scrollTo({ top: s.scrollHeight, behavior: 'smooth' });
    }, 30);
  };

  const down = (node: HTMLElement | null) => {
    setTimeout(() => {
      const s = scrollerRef.current;
      if (!s || !node) return;
      const top =
        node.getBoundingClientRect().top -
        s.getBoundingClientRect().top +
        s.scrollTop -
        12;
      s.scrollTo({ top, behavior: 'smooth' });
    }, 30);
  };

  const addMe = (text: string) => {
    setItems((prev) => [...prev, { id: genId(), type: 'me', text }]);
    toBottom();
  };

  const showTyping = (ms = 650) => {
    const my = sidRef.current;
    const typingId = genId();
    setItems((prev) => [...prev, { id: typingId, type: 'typing' }]);
    toBottom();
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== typingId));
        if (my === sidRef.current) resolve();
      }, ms);
    });
  };

  const openLookup = () => {
    setItems((prev) => [...prev, { id: genId(), type: 'lookup' }]);
  };

  const handleFoundComplete = async () => {
    const my = sidRef.current;
    await new Promise((r) => setTimeout(r, 900));
    if (my !== sidRef.current) return;
    await showTyping();
    if (my !== sidRef.current) return;
    setItems((prev) => [...prev, { id: genId(), type: 'journey' }]);
  };

  const handleNotFoundComplete = async (info: UserInfo) => {
    const my = sidRef.current;
    await showTyping();
    if (my !== sidRef.current) return;
    setItems((prev) => [...prev, { id: genId(), type: 'journey', info }]);
  };

  const handleSelectTctn = async (claimMsgId: number) => {
    setChipsDone(true);
    setItems((prev) =>
      prev.map((it) =>
        it.id === claimMsgId && it.type === 'bot'
          ? {
              ...it,
              html: (
                <>
                  Khách hàng của bạn có bảo hiểm gì?
                  <div className="chips done">
                    <button className="chip">BH sức khỏe người vay</button>
                    <button className="chip on">Trợ cấp thu nhập</button>
                    <button className="chip">BH vật chất xe</button>
                    <button className="chip">BH tai nạn cá nhân</button>
                  </div>
                </>
              ),
            }
          : it
      )
    );
    addMe('Trợ cấp thu nhập');
    await showTyping();
    setItems((prev) => [
      ...prev,
      {
        id: genId(),
        type: 'bot',
        html: <>KH bị làm sao? Nhu cầu bồi thường là gì?</>,
      },
    ]);
    toBottom();
    awaitingRef.current = 'incident';
    setTimeout(() => msgRef.current?.focus(), 300);
  };

  const startClaim = async () => {
    if (claimBusyRef.current) return;
    claimBusyRef.current = true;
    try {
      addMe('Tư vấn bồi thường');
      await showTyping();
      const claimMsgId = genId();
      setChipsDone(false);
      setItems((prev) => [
        ...prev,
        {
          id: claimMsgId,
          type: 'bot',
          html: (
            <>
              Khách hàng của bạn có bảo hiểm gì?
              <div className="chips">
                <button className="chip">BH sức khỏe người vay</button>
                <button
                  className="chip on"
                  onClick={() => handleSelectTctn(claimMsgId)}
                >
                  Trợ cấp thu nhập
                </button>
                <button className="chip">BH vật chất xe</button>
                <button className="chip">BH tai nạn cá nhân</button>
              </div>
            </>
          ),
        },
      ]);
      toBottom();
    } finally {
      setTimeout(() => {
        claimBusyRef.current = false;
      }, 800);
    }
  };

  const handleIncident = async (text: string) => {
    awaitingRef.current = null;
    setChipsDone(true);
    addMe(text);
    await showTyping(800);
    const docsId = genId();
    const N = <span className="need">Cần</span>;
    setItems((prev) => [
      ...prev,
      {
        id: docsId,
        type: 'bot',
        docs: true,
        html: (
          <>
            <b>Hồ sơ bồi thường cho trường hợp này bao gồm:</b>
            <div className="tags mt-8px">
              <span className="tag">Trợ cấp thu nhập</span>
              <span className="tag">Tai nạn</span>
              <span className="tag">Tai nạn giao thông</span>
              <span className="tag">Gãy xương, có thể phẫu thuật</span>
            </div>
            <table className="dt">
              <tbody>
                <tr>
                  <th className="w-55p">Chứng từ</th>
                  <th>Bản nộp</th>
                  <th>Khi nào cần</th>
                </tr>
                <tr>
                  <td>
                    Giấy yêu cầu bồi thường theo mẫu (tải mẫu, điền thông tin và ký) {N}
                  </td>
                  <td>Bản mềm (ảnh chụp/scan)</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>Giấy chứng nhận bảo hiểm {N}</td>
                  <td>Bản mềm</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>CCCD {N}</td>
                  <td>Bản mềm CCCD của người được bảo hiểm chính</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>Giấy ra viện (giấy bệnh viện cấp khi xuất viện) {N}</td>
                  <td>Bản mềm</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>
                    Bảng kê chi phí điều trị nội trú (liệt kê các khoản chi phí trong thời gian nằm
                    viện) {N}
                  </td>
                  <td>Bản mềm</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>Hóa đơn thanh toán viện phí / hóa đơn giá trị gia tăng (GTGT) {N}</td>
                  <td>Bản mềm</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>Tóm tắt bệnh án {N}</td>
                  <td>Bản mềm</td>
                  <td>Luôn cần</td>
                </tr>
                <tr>
                  <td>
                    Biên bản/tường trình tai nạn có xác nhận phù hợp (có chữ ký của nhân chứng và số
                    điện thoại; có mẫu đính kèm) {N}
                  </td>
                  <td>Bản mềm</td>
                  <td>Nếu nằm viện do tai nạn</td>
                </tr>
                <tr>
                  <td>Bằng lái xe của người điều khiển xe {N}</td>
                  <td>Bản mềm</td>
                  <td>Nếu là tai nạn giao thông (TNGT)</td>
                </tr>
                <tr>
                  <td>
                    Giấy chứng nhận phẫu thuật hoặc phiếu mổ{' '}
                    <span className="need">Nếu mổ</span>
                  </td>
                  <td>Bản mềm</td>
                  <td>Nếu có phẫu thuật</td>
                </tr>
                <tr className="dim">
                  <td>Giấy tờ của người thân nằm viện</td>
                  <td>Bản mềm</td>
                  <td>Khi yêu cầu quyền lợi người thân (mục 2.6, D)</td>
                </tr>
                <tr className="dim">
                  <td className="ind">
                    – Bố/mẹ ruột: CCCD của người nằm viện; giấy tờ chứng minh quan hệ (hộ khẩu, giấy
                    khai sinh…)
                  </td>
                  <td></td>
                  <td>Người nằm viện là bố/mẹ ruột</td>
                </tr>
                <tr className="dim">
                  <td className="ind">– Con ruột: giấy khai sinh của con</td>
                  <td></td>
                  <td>Người nằm viện là con</td>
                </tr>
                <tr className="dim">
                  <td className="ind">– Vợ/chồng: CCCD của vợ/chồng; giấy đăng ký kết hôn</td>
                  <td></td>
                  <td>Người nằm viện là vợ/chồng</td>
                </tr>
                <tr>
                  <td>Các chứng từ khác</td>
                  <td></td>
                  <td>Nếu có / khi được yêu cầu</td>
                </tr>
              </tbody>
            </table>
            <div className="tip">
              Gợi ý cho CVKD: chụp đủ các chứng từ có nhãn <b>Cần</b> và nộp một lần qua
              PGD/Fbaohiem để khách không phải bổ sung nhiều lần. Ca cần thẩm định thêm, Mèo chuyển
              đầu mối NNX phụ trách. Mèo chỉ hướng dẫn; quyết định chi trả thuộc đơn vị bảo hiểm,
              theo điều kiện hợp đồng.
            </div>
          </>
        ),
      },
    ]);
    setTimeout(() => {
      const el = document.querySelector<HTMLElement>(`[data-msg-id="${docsId}"]`);
      if (el) down(el);
    }, 0);
  };

  const handleSend = () => {
    const v = msgText.trim();
    if (!v) return;
    if (awaitingRef.current === 'incident') {
      setMsgText('');
      handleIncident(v);
    }
  };

  const handleReset = () => {
    sidRef.current += 1;
    awaitingRef.current = null;
    claimBusyRef.current = false;
    if (scrollerRef.current) scrollerRef.current.scrollTop = 0;
    setItems([
      {
        id: genId(),
        type: 'bot',
        soft: true,
        html: (
          <>
            Xin chào bạn!
            <br />
            Mình là Mèo bảo hiểm của F88.
            <br />
            Bấm dấu + để tra cứu bằng SĐT hoặc CCCD. Mình sẽ giúp bạn tư vấn sản phẩm phù hợp.
          </>
        ),
      },
    ]);
  };

  const handleScroll = () => {
    const s = scrollerRef.current;
    if (!s) return;
    const t = s.scrollTop;
    if (t > 40 && t > lastTopRef.current) setMini(true);
    else if (t < 8) setMini(false);
    lastTopRef.current = t;
  };

  return (
    <div className="app">
      <header>
        <h1>Trò chuyện cùng Mèo bảo hiểm</h1>
        <button className="btn-o" id="reset" onClick={handleReset}>
          Chat mới
        </button>
      </header>

      <div className={`quick ${mini ? 'mini' : ''}`} id="quick">
        <div className="qcard">
          <button className="qhead act" onClick={openLookup}>
            <span className="qic">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
            </span>
            <b>Tư vấn sản phẩm</b>
          </button>
          <div className="qbody">
            <button className="qchip on" onClick={openLookup}>
              Tra cứu thông tin khách hàng
            </button>
          </div>
        </div>

        <div className="qcard">
          <button className="qhead act" onClick={startClaim}>
            <span className="qic">
              <svg width="13" height="13" viewBox="0 0 16 16">
                <path d="M6 1h4v5h5v4h-5v5H6v-5H1V6h5z" fill="currentColor" />
              </svg>
            </span>
            <b>Tư vấn bồi thường</b>
          </button>
          <div className="qbody">
            <button className="qchip on" onClick={startClaim}>
              Tư vấn bồi thường
            </button>
          </div>
        </div>

        <div className="qcard">
          <button className="qhead" onClick={() => setMini(false)}>
            <span className="qic">
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              >
                <circle cx="9.5" cy="6.5" r="4.5" />
                <path d="M6.2 9.8 1.5 14.5" />
              </svg>
            </span>
            <b>Tra cứu sản phẩm</b>
          </button>
          <div className="qbody">
            <button className="qchip">Quyền lợi TCTN NNX</button>
          </div>
        </div>

        <div className="qcard">
          <button className="qhead" onClick={() => setMini(false)}>
            <span className="qic">
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2 5h11M10 2l3 3-3 3M14 11H3M6 8l-3 3 3 3" />
              </svg>
            </span>
            <b>So sánh sản phẩm</b>
          </button>
          <div className="qbody">
            <button className="qchip">So sánh nhanh MSIG, NNX và PVI</button>
          </div>
        </div>
      </div>

      <div id="scroll" ref={scrollerRef} onScroll={handleScroll}>
        <div id="chat">
          {items.map((item) => {
            if (item.type === 'bot') {
              return (
                <div className="row" key={item.id} data-msg-id={item.id}>
                  <div className="av">
                    <img src={CAT} alt="" />
                  </div>
                  <div
                    className={`bot ${item.soft ? 'soft' : ''} ${item.docs ? 'docs' : ''} ${
                      chipsDone ? 'chips-parent-done' : ''
                    }`}
                  >
                    {item.html}
                  </div>
                </div>
              );
            }
            if (item.type === 'me') {
              return (
                <div className="row me" key={item.id}>
                  <div className="bub">{item.text}</div>
                </div>
              );
            }
            if (item.type === 'typing') {
              return (
                <div className="row" key={item.id}>
                  <div className="av">
                    <img src={CAT} alt="" />
                  </div>
                  <div className="bot">
                    <div className="typing">
                      <i />
                      <i />
                      <i />
                    </div>
                  </div>
                </div>
              );
            }
            if (item.type === 'lookup') {
              return (
                <LookupCard
                  key={item.id}
                  onScrollToNode={down}
                  onFoundComplete={handleFoundComplete}
                  onNotFoundComplete={handleNotFoundComplete}
                />
              );
            }
            if (item.type === 'journey') {
              return (
                <JourneyCard
                  key={item.id}
                  info={item.info}
                  scrollerRef={scrollerRef}
                  onScrollToNode={down}
                />
              );
            }
            return null;
          })}
        </div>
      </div>

      <footer>
        <button className="plus" id="plus" title="Tra cứu khách hàng" onClick={openLookup}>
          +
        </button>
        <input
          ref={msgRef}
          className="inp"
          id="msg"
          placeholder="Nhập tin nhắn…"
          autoComplete="off"
          value={msgText}
          onChange={(e) => setMsgText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend();
          }}
        />
        <button className="send" id="send" aria-label="Gửi" onClick={handleSend}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 20.5 21 12 3 3.5l2.5 7L15 12l-9.5 1.5z" />
          </svg>
        </button>
      </footer>
    </div>
  );
}
