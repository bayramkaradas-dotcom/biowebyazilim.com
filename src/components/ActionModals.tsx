import {useEffect, useState, type FormEvent} from 'react';
import {X, Check, ArrowRight} from 'lucide-react';

export type ModalTopic = null | {type: 'quote'; defaultService?: string} | {type: 'portal'};

interface ActionModalsProps {
  topic: ModalTopic;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'Kurumsal Web Tasarım',
  'Özel Web Yazılım',
  'E-Ticaret Sistemleri',
  'Teknik SEO & Performans',
  'Mobil Uygulama',
];

export function ActionModals({topic, onClose}: ActionModalsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setSubmitted(false);
    setErrorMsg('');
    setName('');
    setEmail('');
    setPhone('');
    if (topic?.type === 'quote' && topic.defaultService) {
      setSelectedService(topic.defaultService);
    } else {
      setSelectedService(SERVICE_OPTIONS[0]);
    }
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [topic, onClose]);

  if (!topic) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Lütfen geçerli bir e-posta adresi giriniz.');
      return;
    }
    if (topic.type === 'quote' && name.trim().length < 2) {
      setErrorMsg('Lütfen adınızı ve soyadınızı giriniz.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <div
      className="strata-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bioweb-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="strata-modal-panel">
        <button
          type="button"
          onClick={onClose}
          className="strata-modal-close"
          aria-label="Pencereyi kapat"
        >
          <X size={18} />
        </button>

        {topic.type === 'quote' && (
          <div>
            <p className="strata-modal-kicker">Proje Keşfi & Teklif</p>
            <h2 id="bioweb-modal-title" className="strata-modal-title">
              Bioweb ile Projenizi Planlayın
            </h2>
            <p className="strata-modal-body">
              İhtiyaç duyduğunuz çözümü seçin; İzmir merkezli yazılım ve tasarım ekibimiz aynı gün dönüş yapsın.
            </p>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="strata-modal-form" noValidate>
                <div className="strata-tier-group" role="radiogroup" aria-label="Hizmet alanı">
                  {SERVICE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedService(opt)}
                      className={`strata-tier-btn ${selectedService === opt ? 'is-active' : ''}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <label className="strata-field">
                  <span>Ad Soyad / Firma</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn. Ahmet Yılmaz — Ege Lojistik"
                    required
                  />
                </label>
                <label className="strata-field">
                  <span>Kurumsal E-posta</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="adiniz@firma.com.tr"
                    required
                  />
                </label>
                <label className="strata-field">
                  <span>Telefon (İsteğe bağlı)</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+90 5XX XXX XX XX"
                  />
                </label>
                {errorMsg && <p className="strata-error">{errorMsg}</p>}
                <button type="submit" className="strata-modal-cta">
                  Teklif Talebi Gönder <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <div className="strata-confirm">
                <Check size={20} className="text-[#3ff299] shrink-0" />
                <div>
                  <p className="font-medium text-white">Talebiniz alındı</p>
                  <p className="text-sm text-[#b9b8bb] mt-1">
                    <strong>{selectedService}</strong> kapsamındaki proje talebiniz için{' '}
                    <strong>{email}</strong> adresine en kısa sürede dönüş sağlanacaktır.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {topic.type === 'portal' && (
          <div>
            <p className="strata-modal-kicker">Müşteri & Destek Erişimi</p>
            <h2 id="bioweb-modal-title" className="strata-modal-title">
              Bioweb Müşteri Paneli
            </h2>
            <p className="strata-modal-body">
              Alan adı, sunucu durumu, bakım sözleşmesi ve teknik destek taleplerinizi yönetmek için kayıtlı e-postanızla oturum açın.
            </p>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="strata-modal-form" noValidate>
                <label className="strata-field">
                  <span>Kayıtlı Müşteri E-postası</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="musteri@kurum.com.tr"
                    required
                  />
                </label>
                {errorMsg && <p className="strata-error">{errorMsg}</p>}
                <button type="submit" className="strata-modal-cta">
                  Giriş Bağlantısı Gönder <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <div className="strata-confirm">
                <Check size={20} className="text-[#3ff299] shrink-0" />
                <div>
                  <p className="font-medium text-white">Doğrulama bağlantısı gönderildi</p>
                  <p className="text-sm text-[#b9b8bb] mt-1">
                    Tek kullanımlık güvenli panel giriş bağlantısı <strong>{email}</strong> adresine iletildi.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
