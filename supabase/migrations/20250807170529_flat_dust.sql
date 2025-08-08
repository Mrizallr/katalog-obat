/*
  # Drug Catalog Database Schema

  1. New Tables
    - `categories` 
      - `id` (uuid, primary key)
      - `name` (text, unique)
      - `description` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `drugs`
      - `id` (uuid, primary key)  
      - `name` (text, not null)
      - `composition` (text, not null)
      - `description` (text, not null)
      - `category_id` (uuid, foreign key)
      - `drug_class` (text, not null)
      - `dosage` (text, not null)
      - `side_effects` (text, not null)
      - `warnings` (text, not null)
      - `image_url` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access on drugs and categories
    - Add policies for authenticated admin access for modifications

  3. Sample Data
    - Insert sample categories (Antibiotik, Analgesik, etc.)
    - Insert sample drugs with complete information
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create drugs table  
CREATE TABLE IF NOT EXISTS drugs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  composition text NOT NULL,
  description text NOT NULL,
  category_id uuid REFERENCES categories(id),
  drug_class text NOT NULL,
  dosage text NOT NULL,
  side_effects text NOT NULL,
  warnings text NOT NULL,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE drugs ENABLE ROW LEVEL SECURITY;

-- Policies for categories (public read, authenticated write)
CREATE POLICY "Categories are publicly readable"
  ON categories
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert categories"
  ON categories
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update categories"
  ON categories
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete categories"
  ON categories
  FOR DELETE
  TO authenticated
  USING (true);

-- Policies for drugs (public read, authenticated write)
CREATE POLICY "Drugs are publicly readable"
  ON drugs
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert drugs"
  ON drugs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update drugs"
  ON drugs
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can delete drugs"
  ON drugs
  FOR DELETE
  TO authenticated
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_drugs_name ON drugs(name);
CREATE INDEX IF NOT EXISTS idx_drugs_category_id ON drugs(category_id);
CREATE INDEX IF NOT EXISTS idx_drugs_drug_class ON drugs(drug_class);
CREATE INDEX IF NOT EXISTS idx_categories_name ON categories(name);

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
  ('Antibiotik', 'Obat untuk mengobati infeksi bakteri'),
  ('Analgesik', 'Obat pereda nyeri dan penurun panas'),
  ('Antihistamin', 'Obat untuk mengatasi reaksi alergi'),
  ('Antacida', 'Obat untuk mengatasi gangguan lambung'),
  ('Antihipertensi', 'Obat untuk menurunkan tekanan darah tinggi'),
  ('Antiinflamasi', 'Obat untuk mengurangi peradangan'),
  ('Bronkodilator', 'Obat untuk melebarkan saluran napas'),
  ('Diuretik', 'Obat untuk mengeluarkan kelebihan cairan tubuh')
ON CONFLICT (name) DO NOTHING;

-- Insert sample drugs
INSERT INTO drugs (name, composition, description, category_id, drug_class, dosage, side_effects, warnings, image_url) 
SELECT 
  'Paracetamol',
  'Paracetamol 500 mg',
  'Paracetamol adalah obat analgesik dan antipiretik yang digunakan untuk meredakan nyeri ringan hingga sedang dan menurunkan demam. Obat ini bekerja dengan cara menghambat produksi prostaglandin di otak yang menyebabkan rasa sakit dan demam.',
  c.id,
  'Analgesik',
  'Dewasa: 1-2 tablet (500-1000 mg) setiap 4-6 jam. Maksimal 4 gram per hari. Anak: 10-15 mg/kg berat badan setiap 4-6 jam.',
  'Efek samping jarang terjadi pada dosis normal. Dapat menyebabkan: mual, muntah, konstipasi, reaksi alergi kulit. Overdosis dapat menyebabkan kerusakan hati yang serius.',
  'Hindari penggunaan bersamaan dengan alkohol. Hati-hati pada pasien dengan gangguan fungsi hati atau ginjal. Konsultasikan dengan dokter jika gejala tidak membaik dalam 3 hari.',
  'https://images.pexels.com/photos/3873146/pexels-photo-3873146.jpeg'
FROM categories c WHERE c.name = 'Analgesik'

UNION ALL

SELECT 
  'Amoxicillin',
  'Amoxicillin trihydrate 500 mg',
  'Amoxicillin adalah antibiotik golongan penisilin yang digunakan untuk mengobati berbagai infeksi bakteri seperti infeksi saluran pernapasan, infeksi saluran kemih, dan infeksi kulit. Bekerja dengan cara menghambat sintesis dinding sel bakteri.',
  c.id,
  'Antibiotik',
  'Dewasa: 250-500 mg setiap 8 jam atau 500-875 mg setiap 12 jam. Anak: 20-40 mg/kg per hari dibagi dalam 3 dosis. Diminum selama 7-10 hari.',
  'Diare, mual, muntah, sakit perut, ruam kulit, kandidiasis oral atau vaginal. Reaksi alergi berat (anafilaksis) jarang terjadi namun dapat mengancam nyawa.',
  'Tidak boleh digunakan pada pasien yang alergi penisilin. Beritahu dokter tentang riwayat alergi. Habiskan seluruh dosis yang diresepkan meskipun gejala sudah membaik.',
  'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg'
FROM categories c WHERE c.name = 'Antibiotik'

UNION ALL

SELECT 
  'Cetirizine',
  'Cetirizine HCl 10 mg',
  'Cetirizine adalah antihistamin generasi kedua yang digunakan untuk mengobati gejala alergi seperti bersin, hidung tersumbat, mata berair, dan gatal-gatal. Bekerja dengan cara memblokir reseptor histamin H1.',
  c.id,
  'Antihistamin',
  'Dewasa dan anak >12 tahun: 10 mg sekali sehari. Anak 6-12 tahun: 5-10 mg sekali sehari. Anak 2-6 tahun: 2.5-5 mg sekali sehari.',
  'Mengantuk (meskipun lebih ringan dari antihistamin generasi pertama), mulut kering, sakit kepala, kelelahan, mual, konstipasi.',
  'Hati-hati pada pasien dengan gangguan ginjal - perlu penyesuaian dosis. Hindari mengendarai kendaraan jika merasa mengantuk. Hindari alkohol.',
  'https://images.pexels.com/photos/3683073/pexels-photo-3683073.jpeg'
FROM categories c WHERE c.name = 'Antihistamin'

UNION ALL

SELECT 
  'Omeprazole',
  'Omeprazole 20 mg',
  'Omeprazole adalah penghambat pompa proton (PPI) yang digunakan untuk mengobati tukak lambung, GERD, dan kondisi kelebihan asam lambung lainnya. Bekerja dengan cara mengurangi produksi asam lambung.',
  c.id,
  'Antacida',
  'Dewasa: 20-40 mg sekali sehari sebelum makan. Untuk tukak lambung: 20 mg sekali sehari selama 4-8 minggu. Untuk GERD: 20-40 mg sekali sehari.',
  'Sakit kepala, mual, diare, konstipasi, sakit perut, flatulensi. Penggunaan jangka panjang dapat menyebabkan defisiensi vitamin B12 dan magnesium.',
  'Tidak direkomendasikan untuk penggunaan jangka panjang tanpa pengawasan dokter. Dapat berinteraksi dengan obat lain seperti clopidogrel dan warfarin.',
  'https://images.pexels.com/photos/3683071/pexels-photo-3683071.jpeg'
FROM categories c WHERE c.name = 'Antacida'

UNION ALL

SELECT 
  'Amlodipine',
  'Amlodipine besylate 5 mg',
  'Amlodipine adalah obat calcium channel blocker yang digunakan untuk mengobati hipertensi dan angina. Bekerja dengan cara merelaksasi otot polos pembuluh darah sehingga menurunkan tekanan darah.',
  c.id,
  'Antihipertensi',
  'Dewasa: Dosis awal 5 mg sekali sehari, dapat ditingkatkan hingga 10 mg sekali sehari jika diperlukan. Lansia: mulai dengan 2.5 mg sekali sehari.',
  'Pembengkakan pergelangan kaki, pusing, kelelahan, muka memerah, jantung berdebar. Efek samping biasanya ringan dan sementara.',
  'Hati-hati pada pasien dengan gangguan fungsi hati. Hindari berhenti mendadak tanpa konsultasi dokter. Pantau tekanan darah secara teratur.',
  'https://images.pexels.com/photos/3683064/pexels-photo-3683064.jpeg'
FROM categories c WHERE c.name = 'Antihipertensi'

UNION ALL

SELECT 
  'Ibuprofen',
  'Ibuprofen 400 mg',
  'Ibuprofen adalah obat antiinflamasi nonsteroid (NSAID) yang digunakan untuk meredakan nyeri, peradangan, dan demam. Bekerja dengan cara menghambat enzim cyclooxygenase (COX).',
  c.id,
  'Antiinflamasi',
  'Dewasa: 200-400 mg setiap 4-6 jam. Maksimal 1200 mg per hari untuk penggunaan tanpa resep dokter. Diminum setelah makan untuk mengurangi iritasi lambung.',
  'Sakit perut, mual, muntah, diare, pusing, sakit kepala. Penggunaan jangka panjang dapat menyebabkan tukak lambung dan gangguan ginjal.',
  'Hindari pada pasien dengan riwayat tukak lambung, gangguan ginjal berat, atau alergi aspirin. Gunakan dosis efektif terendah dalam waktu sesingkat mungkin.',
  'https://images.pexels.com/photos/3683069/pexels-photo-3683069.jpeg'
FROM categories c WHERE c.name = 'Antiinflamasi'

UNION ALL

SELECT 
  'Salbutamol',
  'Salbutamol sulfate 2 mg',
  'Salbutamol adalah bronkodilator beta-2 agonis yang digunakan untuk mengobati asma dan COPD. Bekerja dengan cara merelaksasi otot polos bronkus sehingga melebarkan saluran napas.',
  c.id,
  'Bronkodilator',
  'Dewasa: 2-4 mg 3-4 kali sehari. Anak 2-6 tahun: 1-2 mg 3-4 kali sehari. Anak 6-12 tahun: 2 mg 3-4 kali sehari. Untuk inhaler: 1-2 semprotan saat dibutuhkan.',
  'Tremor, jantung berdebar, sakit kepala, kram otot, gugup, iritabilitas. Efek samping biasanya ringan dan sementara.',
  'Hati-hati pada pasien dengan penyakit jantung, hipertiroidisme, atau diabetes. Jangan melebihi dosis yang direkomendasikan. Konsultasikan jika serangan asma tidak membaik.',
  'https://images.pexels.com/photos/3683068/pexels-photo-3683068.jpeg'
FROM categories c WHERE c.name = 'Bronkodilator'

UNION ALL

SELECT 
  'Furosemide',
  'Furosemide 40 mg',
  'Furosemide adalah diuretik kuat (loop diuretic) yang digunakan untuk mengobati edema dan hipertensi. Bekerja dengan cara menghambat reabsorpsi natrium dan klorida di tubulus ginjal.',
  c.id,
  'Diuretik',
  'Dewasa: 20-80 mg sekali sehari atau sesuai kebutuhan. Untuk edema: 40 mg 1-2 kali sehari. Dosis dapat disesuaikan berdasarkan respons pasien.',
  'Dehidrasi, hipokalemia, hiponatremia, pusing, sakit kepala, mual, kram otot, gangguan pendengaran (pada dosis tinggi).',
  'Pantau kadar elektrolit, terutama kalium. Hindari dehidrasi. Hati-hati pada pasien lansia dan dengan gangguan fungsi ginjal. Minum cukup cairan.',
  'https://images.pexels.com/photos/3683067/pexels-photo-3683067.jpeg'
FROM categories c WHERE c.name = 'Diuretik'
ON CONFLICT DO NOTHING;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_categories_updated_at 
    BEFORE UPDATE ON categories 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_drugs_updated_at 
    BEFORE UPDATE ON drugs 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();