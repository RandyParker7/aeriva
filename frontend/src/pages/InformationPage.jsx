import { useEffect, useState } from 'react'
import { getPollutantUnit } from '../utils/pollutants'
import { getAirQualityRanges } from '../utils/airQuality'
import './InformationPage.css'

const concentrationFormatter = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 1,
})

const pollutants = [
  {
    symbol: 'PM2.5',
    name: 'Partikulat halus',
    description:
      'Partikel halus di udara dengan diameter 2,5 mikrometer atau lebih kecil yang dapat masuk hingga ke paru-paru dan berisiko mengganggu kesehatan pernapasan.',
  },
  {
    symbol: 'CO',
    name: 'Karbon monoksida',
    description:
      'Gas tidak berwarna dan tidak berbau yang dihasilkan dari pembakaran tidak sempurna bahan bakar. Paparan dalam jumlah tinggi dapat mengurangi kemampuan darah membawa oksigen.',
  },
  {
    symbol: 'NO2',
    name: 'Nitrogen dioksida',
    description:
      'Gas polutan yang umumnya dihasilkan dari pembakaran bahan bakar, terutama kendaraan bermotor dan aktivitas industri. Paparannya dapat menyebabkan iritasi saluran pernapasan.',
  },
  {
    symbol: 'SO2',
    name: 'Sulfur dioksida',
    description:
      'Gas yang dihasilkan dari pembakaran bahan bakar yang mengandung sulfur, seperti batu bara dan minyak bumi. Gas ini dapat menyebabkan iritasi pada saluran pernapasan.',
  },
  {
    symbol: 'O3',
    name: 'Ozon',
    description:
      'Ozon di permukaan tanah yang terbentuk melalui reaksi kimia antara polutan dan sinar matahari. Konsentrasi tinggi dapat menyebabkan gangguan pernapasan dan iritasi paru-paru.',
  },
]

const cities = ['Surabaya', 'Pasuruan', 'Malang', 'Kediri', 'Jember']

const scenarios = [
  {
    icon: 'history',
    name: 'Skenario 1',
    description:
      'Menggunakan riwayat konsentrasi polutan yang dipilih sebagai input model.',
    type: '3 fitur input',
    features: [
      'Konsentrasi polutan 1 jam sebelumnya',
      'Konsentrasi polutan 2 jam sebelumnya',
      'Konsentrasi polutan 3 jam sebelumnya',
    ],
    note:
      'Skenario ini melihat pola perubahan polutan dari riwayat konsentrasinya.',
  },
  {
    icon: 'weather',
    name: 'Skenario 2',
    description:
      'Menggabungkan riwayat polutan dengan kondisi cuaca pada waktu yang sama.',
    type: '21 fitur input',
    features: [
      '3 nilai historis polutan: 1, 2, dan 3 jam sebelumnya',
      'Suhu, kelembapan, curah hujan, tekanan udara, kecepatan angin, arah angin',
      'Setiap variabel cuaca menggunakan riwayat 1, 2, dan 3 jam sebelum',
    ],
    note:
      'Skenario ini menambahkan variabel meteorologi untuk melihat pengaruh cuaca terhadap konsentrasi polutan.',
  },
]

function InformationIcon({ name }) {
  const iconPaths = {
    air: (
      <>
        <path d="M3 8h12a2 2 0 1 0-2-2" />
        <path d="M2 12h16a2 2 0 1 1-2 2" />
        <path d="M4 16h6" />
      </>
    ),
    location: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    history: (
      <>
        <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    weather: (
      <>
        <path d="M7 18h9a4 4 0 0 0 .5-8A6 6 0 0 0 5 11a3.5 3.5 0 0 0 2 7Z" />
        <path d="m9 21-1 2M14 21l-1 2M19 21l-1 2" />
      </>
    ),
    model: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="14" y="4" width="6" height="6" rx="1.5" />
        <rect x="9" y="15" width="6" height="6" rx="1.5" />
        <path d="M7 10v2h9v-2M12 12v3" />
      </>
    ),
    insight: (
      <>
        <path d="M4 19V5M4 19h17" />
        <path d="m7 15 4-4 3 2 5-6" />
        <path d="M16 7h3v3" />
      </>
    ),
    download: (
      <>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <path d="m7 10 5 5 5-5M12 15V3" />
      </>
    ),
  }

  return (
    <svg
      className="information-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  )
}

function InformationPage() {
  const [selectedPollutant, setSelectedPollutant] = useState(null)

  useEffect(() => {
    if (!selectedPollutant) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedPollutant(null)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedPollutant])

  return (
    <main className="page-content information-page">
      <header className="information-page-header">
        <h1>Information</h1>
        <section className="information-opening" aria-labelledby="information-opening-title">
          <div className="information-opening-content">
            <span className="information-opening-badge">
              <InformationIcon name="air" />
              Kualitas udara Jawa Timur
            </span>
            <h2 id="information-opening-title">
              <span>AERIVA</span>
            </h2>
            <p>
              AERIVA merupakan aplikasi yang dirancang untuk memprediksi konsentrasi polutan udara di Provinsi Jawa Timur 
              menggunakan algoritma LightGBM (Light Gradient Boosting Machine). Aplikasi ini dilengkapi interpretasi SHAP 
              untuk menjelaskan faktor yang memengaruhi hasil prediksi, serta menyediakan pilihan lokasi, skenario prediksi, 
              dan visualisasi evaluasi model.
            </p>
            <ul className="information-opening-highlights" aria-label="Cakupan AERIVA">
              <li><strong>5</strong><span>kota</span></li>
              <li><strong>5</strong><span>polutan</span></li>
              <li><strong>2</strong><span>skenario</span></li>
            </ul>
          </div>
          <div className="information-opening-visual" aria-hidden="true">
            <img src="/aeriva-logo.png" alt="" />
          </div>
        </section>
      </header>
      <section className="information-overview" aria-label="Informasi prediksi AERIVA">
        <div className="information-coverage">
          <article className="information-card">
            <div className="information-card-heading">
              <span className="information-card-icon">
                <InformationIcon name="air" />
              </span>
              <div>
                <h2>Polutan yang diprediksi</h2>
                <p>Lima parameter kualitas udara</p>
              </div>
            </div>
            <ul className="information-pollutants">
              {pollutants.map((pollutant) => (
                <li key={pollutant.symbol}>
                  <span className="information-pollutant-symbol">
                    {pollutant.symbol}
                  </span>
                  <span className="information-pollutant-description">
                    <span className="information-pollutant-name">
                      {pollutant.name}
                    </span>
                    <span className="information-pollutant-unit">
                      {getPollutantUnit(pollutant.symbol)}
                    </span>
                  </span>
                  <button
                    className="information-pollutant-info"
                    type="button"
                    aria-label={`Informasi tentang ${pollutant.name}`}
                    onClick={() => setSelectedPollutant(pollutant)}
                  >
                    ?
                  </button>
                </li>
              ))}
            </ul>
          </article>

          <article className="information-card">
            <div className="information-card-heading">
              <span className="information-card-icon">
                <InformationIcon name="location" />
              </span>
              <div>
                <h2>Cakupan wilayah</h2>
                <p>Lima kota di Provinsi Jawa Timur</p>
              </div>
            </div>
            <ul className="information-city-list">
              {cities.map((city) => (
                <li key={city}>
                  <InformationIcon name="location" />
                  {city}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <section className="information-scenarios" aria-labelledby="scenarios-title">
          <div className="information-section-heading">
            <span className="information-eyebrow">Pendekatan prediksi</span>
            <h2 id="scenarios-title">Dua skenario, fitur yang berbeda</h2>
          </div>
          <div className="information-scenario-grid">
            {scenarios.map((scenario) => (
              <article className="information-scenario-card" key={scenario.name}>
                <div className="information-scenario-topline">
                  <span className="information-card-icon">
                    <InformationIcon name={scenario.icon} />
                  </span>
                  <span className="information-scenario-type">
                    {scenario.type}
                  </span>
                </div>
                <h3>{scenario.name}</h3>
                <p>{scenario.description}</p>
                <ul className="information-scenario-features">
                  {scenario.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <p className="information-scenario-note">{scenario.note}</p>
              </article>
            ))}
          </div>
        </section>

        <aside className="information-method" aria-label="Model dan interpretasi">
          <div className="information-method-copy">
            <span className="information-eyebrow">Model &amp; interpretasi</span>
            <div className="information-method-heading">
              <span className="information-card-icon">
                <InformationIcon name="model" />
              </span>
              <h2>LightGBM</h2>
            </div>
            <p>
              Prediksi dibuat dengan model LightGBM, algoritma machine
              learning berbasis pohon keputusan yang efisien untuk mempelajari
              pola dari data historis.
            </p>
          </div>
          <div className="information-method-note">
            <span className="information-card-icon">
              <InformationIcon name="insight" />
            </span>
            <div>
              <h3>Interpretasi SHAP</h3>
              <p>
                SHAP menunjukkan kontribusi setiap fitur terhadap hasil:
                nilai positif mendorong prediksi naik, sedangkan nilai negatif
                mendorongnya turun. Ini menjelaskan pengaruh fitur, bukan
                hubungan sebab-akibat.
              </p>
            </div>
          </div>
        </aside>

        <section className="information-tutorial" aria-labelledby="tutorial-title">
          <div className="information-section-heading">
            <span className="information-eyebrow">Panduan penggunaan</span>
            <h2 id="tutorial-title">AERIVA</h2>
          </div>
          <ol className="information-tutorial-steps">
            <li className="information-tutorial-step">
              <span className="information-tutorial-number">01</span>
              <div>
                <h3>Buka Halaman Prediction</h3>
                <p>
                  Pilih kota dan polutan. AERIVA menjalankan prediksi satu jam
                  ke depan dengan model final yang ditetapkan untuk kombinasi
                  tersebut.
                </p>
              </div>
            </li>
            <li className="information-tutorial-step">
              <span className="information-tutorial-number">02</span>
              <div>
                <h3>Tentukan waktu prediksi</h3>
                <p>
                  Untuk memilih skenario, tanggal, dan jam secara manual, buka
                  halaman <strong>Interpretation</strong>, lalu tekan
                  <strong> Jalankan prediksi</strong>. Di sana, Skenario 1 dan
                  Skenario 2 dapat dicoba secara terpisah.
                </p>
              </div>
            </li>
            <li className="information-tutorial-step">
              <span className="information-tutorial-number">03</span>
              <div>
                <h3>Pahami faktor yang mempengaruhi hasil prediksi</h3>
                <p>
                  Baca bagian Interpretasi SHAP, garis hijau menunjukkan fitur
                  yang mendorong hasil naik, garis merah mendorong hasil turun.
                  Panjang garis menunjukkan besar kontribusi masing - masing fitur.
                </p>
              </div>
            </li>
            <li className="information-tutorial-step">
              <span className="information-tutorial-number">04</span>
              <div>
                <h3>Bandingkan Hasil Prediksi di halaman Evaluation</h3>
                <p>
                  Pilih kota, jenis polutan, dan rentang waktu untuk mengevaluasi performa model. 
                  Lihat perbandingan metrik evaluasi, hasil prediksi Skenario 1 dan 2, serta data aktual. 
                  Arahkan kursor ke grafik untuk melihat detail nilai pada setiap jam.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section className="information-manual" aria-labelledby="manual-title">
          <div className="information-manual-copy">
            <span className="information-eyebrow">Dokumentasi</span>
            <h2 id="manual-title">Manual Book AERIVA</h2>
            <p>
              Unduh panduan lengkap untuk mempelajari fitur dan cara
              menggunakan AERIVA.
            </p>
          </div>
          <a
            className="information-manual-download"
            href="/file/MANUAL BOOK - AERIVA.pdf"
            download="MANUAL BOOK - AERIVA.pdf"
          >
            <InformationIcon name="download" />
            <span>Unduh Manual Book</span>
            <span className="information-manual-format">PDF</span>
          </a>
        </section>
      </section>
      {selectedPollutant && (
        <div
          className="information-pollutant-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedPollutant(null)
            }
          }}
        >
          <section
            className="information-pollutant-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pollutant-modal-title"
            aria-describedby="pollutant-modal-description"
          >
            <button
              className="information-pollutant-modal-close"
              type="button"
              aria-label="Tutup informasi"
              autoFocus
              onClick={() => setSelectedPollutant(null)}
            >
              ×
            </button>
            <div className="information-pollutant-modal-label">
              <span className="information-pollutant-symbol">
                {selectedPollutant.symbol}
              </span>
              <span className="information-pollutant-unit">
                {getPollutantUnit(selectedPollutant.symbol)}
              </span>
            </div>
            <h2 id="pollutant-modal-title">{selectedPollutant.name}</h2>
            <p id="pollutant-modal-description">
              {selectedPollutant.description}
            </p>
            <section
              className="information-pollutant-ranges"
              aria-labelledby="pollutant-ranges-title"
            >
              <h3 id="pollutant-ranges-title">Rentang konsentrasi</h3>
              <p>
                Batas atas termasuk dalam rentang, nilai di atas batas terakhir
                masuk kategori Berbahaya.
              </p>
              <div className="information-pollutant-range-levels">
                {getAirQualityRanges(selectedPollutant.symbol).map((range) => (
                  <div
                    className={`information-pollutant-range-level information-pollutant-range-level--${range.key}`}
                    key={range.key}
                  >
                    <span>{range.label}</span>
                    <strong>
                      {range.max === null
                        ? `> ${concentrationFormatter.format(range.min)}`
                        : range.min === 0
                          ? `0–${concentrationFormatter.format(range.max)}`
                          : `> ${concentrationFormatter.format(range.min)}–${concentrationFormatter.format(range.max)}`}
                    </strong>
                  </div>
                ))}
              </div>
            </section>
          </section>
        </div>
      )}
    </main>
  )
}

export default InformationPage
