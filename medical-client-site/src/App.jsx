import React, { useState } from 'react';
import './index.css';

function App() {
  const [hospitalName, setHospitalName] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [fileNumber, setFileNumber] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [admissionCode, setAdmissionCode] = useState('');
  const [ticketDescription, setTicketDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
    } else {
      alert('لطفاً فقط فایل تصویری انتخاب کنید.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // در آینده برای ارسال فایل به همراه متن به FastAPI از FormData استفاده می‌کنیم
    const formData = new FormData();
    formData.append('hospital', hospitalName.trim());
    formData.append('subject', ticketSubject.trim());
    formData.append('file_number', fileNumber.trim() || "ثبت نشده");
    formData.append('serial_number', serialNumber.trim() || "ثبت نشده");
    formData.append('admission_code', admissionCode.trim() || "ثبت نشده");
    formData.append('description', ticketDescription.trim());
    if (selectedFile) {
      formData.append('attachment', selectedFile);
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/tickets', {
        method: 'POST',
        body: formData, // ارسال مستقیم FormData به FastAPI
      });

      if (response.ok) {
        setMessage({ text: 'تیکت شما با موفقیت ثبت شد.', type: 'success' });
        setHospitalName(''); setTicketSubject(''); setFileNumber(''); setSerialNumber(''); setAdmissionCode(''); setTicketDescription(''); setSelectedFile(null);
      } else {
        setMessage({ text: 'خطایی از سمت سرور رخ داد.', type: 'error' });
      }
    } catch (error) {
      setMessage({ text: 'ارسال فرضی: اطلاعات آماده متصل شدن به FastAPI است.', type: 'success' });
    }
  };

  return (
    <div className="client-body">
      <div className="form-container">
        <div className="form-header">
          <h2>🏥 سامانه ثبت تیکت بیمارستانی مِد</h2>
          <p>اطلاعات دستگاه و مشکل رخ داده را جهت بررسی تکنسین‌ها وارد کنید.</p>
        </div>

        {message.text && <div className={`alert-box ${message.type}`}>{message.text}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-grid-two">
            <div className="form-group">
              <label>نام بیمارستان / مرکز درمانی <span className="required">*</span></label>
              <input type="text" required placeholder="مثال: بیمارستان امام خمینی" value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>موضوع یا عنوان مشکل <span className="required">*</span></label>
              <input type="text" required placeholder="مثال: خرابی مانیتور علائم حیاتی" value={ticketSubject} onChange={(e) => setTicketSubject(e.target.value)} />
            </div>
          </div>

          <div className="form-grid-three">
            <div className="form-group">
              <label>شماره پرونده دستگاه</label>
              <input type="text" placeholder="مثال: ۵۴۸/۹۸" value={fileNumber} onChange={(e) => setFileNumber(e.target.value)} />
            </div>
            <div className="form-group">
              <label>شماره سریال دستگاه</label>
              <input type="text" placeholder="مثال: MN-774-BIO" value={serialNumber} onChange={(e) => setSerialNumber(e.target.value)} />
            </div>
            <div className="form-group">
              <label>کد پذیرش بیمار</label>
              <input type="text" placeholder="مثال: ADM-9942" value={admissionCode} onChange={(e) => setAdmissionCode(e.target.value)} />
            </div>
          </div>

          <div className="form-group">
            <label>شرح کامل جزییات خطا <span className="required">*</span></label>
            <textarea rows="3" required placeholder="دستگاه چه علائمی دارد..." value={ticketDescription} onChange={(e) => setTicketDescription(e.target.value)} />
          </div>

          <div className="file-upload-row">
            <label htmlFor="file-input" className="btn-file-label">📎 پیوست تصویر خطا (اختیاری)</label>
            <input id="file-input" type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
            <span className="file-name-text">{selectedFile ? selectedFile.name : 'فایلی انتخاب نشده است'}</span>
          </div>

          <button type="submit" className="btn-submit">ثبت و ارسال تیکت پشتیبانی</button>
        </form>
      </div>
    </div>
  );
}

export default App;