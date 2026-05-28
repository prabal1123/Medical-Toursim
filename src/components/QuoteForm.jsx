// import '../styles/QuoteForm.css';

// const QuoteForm = () => {
//   return (
//     <div className="quote-form-card">
//       <div className="form-header">
//         <p className="form-tag">FREE · CONFIDENTIAL</p>
//         <h2 className="form-title">Request a medical opinion</h2>
//         <p className="form-subtitle">A coordinator will reach out within one business hour.</p>
//       </div>

//       <div className="form-body">
//         <div className="form-group">
//           <label>FULL NAME</label>
//           <input type="text" placeholder="Your name" />
//         </div>

//         <div className="form-row">
//           <div className="form-group">
//             <label>COUNTRY</label>
//             <select>
//               <option>Select</option>
//               <option>India</option>
//               <option>USA</option>
//               <option>UAE</option>
//               <option>UK</option>
//               <option>Canada</option>
//             </select>
//           </div>
//           <div className="form-group">
//             <label>PHONE</label>
//             <input type="tel" placeholder="+1 555 0100" />
//           </div>
//         </div>

//         <div className="form-group">
//           <label>MEDICAL CONDITION</label>
//           <textarea placeholder="Briefly describe the condition or procedure of interest" rows={4} />
//         </div>

//         <div className="form-upload">
//           <span className="upload-icon">⬆</span>
//           <div className="upload-text">
//             <p>Upload medical reports <span>(optional)</span></p>
//           </div>
//           <p className="upload-hint">PDF · JPG · max 25MB</p>
//         </div>

//         <button className="form-submit">Request Free Quote</button>

//         <p className="form-footer">🔒 Your information is encrypted and never shared without consent.</p>
//       </div>
//     </div>
//   );
// };

// export default QuoteForm;
import { useState, useRef } from 'react';
import { supabase } from '../supabaseClient'; // Make sure this path correctly points to your client file
import '../styles/QuoteForm.css';

const QuoteForm = () => {
  // 1. Establish state variables for your input text/dropdowns
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [medicalCondition, setMedicalCondition] = useState('');
  
  // 2. State for the files and submission loading state
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  
  // Create a ref for a hidden file input so clicking your custom upload div opens the file picker
  const fileInputRef = useRef(null);

  // 3. Handle data saving and file uploads on form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let reportUrl = null;

      // Check if a user selected a file, and upload it first
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
        const filePath = `user-quotes/${fileName}`;

        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('medical-reports')
          .upload(filePath, file);

        if (uploadError) {
          throw new Error(`File upload failed: ${uploadError.message}`);
        }

        reportUrl = uploadData.path; // Keep track of the storage path string
      }

      // Save everything to the database table
      const { error: dbError } = await supabase
        .from('medical_quotes')
        .insert([
          {
            full_name: fullName,
            country: country,
            phone: phone,
            medical_condition: medicalCondition,
            report_url: reportUrl
          }
        ]);

      if (dbError) throw dbError;

      // Reset form states on success
      alert('Your quote request has been sent successfully!');
      setFullName('');
      setCountry('');
      setPhone('');
      setMedicalCondition('');
      setFile(null);

    } catch (error) {
      console.error('Submission Error:', error);
      alert(`Submission failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quote-form-card">
      <div className="form-header">
        <p className="form-tag">FREE · CONFIDENTIAL</p>
        <h2 className="form-title">Request a medical opinion</h2>
        <p className="form-subtitle">A coordinator will reach out within one business hour.</p>
      </div>

      {/* Wrap everything in an HTML form element to leverage standard form submission */}
      <form onSubmit={handleSubmit} className="form-body">
        
        <div className="form-group">
          <label>FULL NAME</label>
          <input 
            type="text" 
            placeholder="Your name" 
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>COUNTRY</label>
            <select 
              value={country} 
              onChange={(e) => setCountry(e.target.value)}
              required
            >
              <option value="">Select</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UAE">UAE</option>
              <option value="UK">UK</option>
              <option value="Canada">Canada</option>
            </select>
          </div>
          <div className="form-group">
            <label>PHONE</label>
            <input 
              type="tel" 
              placeholder="+1 555 0100" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>MEDICAL CONDITION</label>
          <textarea 
            placeholder="Briefly describe the condition or procedure of interest" 
            rows={4} 
            value={medicalCondition}
            onChange={(e) => setMedicalCondition(e.target.value)}
            required
          />
        </div>

        {/* Hidden HTML input for native file picking */}
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept=".pdf,.jpg,.jpeg" 
          onChange={(e) => setFile(e.target.files[0] || null)}
        />

        {/* Custom styled file upload container clicking triggers the hidden input */}
        <div 
          className={`form-upload ${file ? 'file-selected' : ''}`} 
          onClick={() => fileInputRef.current?.click()}
          style={{ cursor: 'pointer' }}
        >
          <span className="upload-icon">⬆</span>
          <div className="upload-text">
            <p>
              {file ? `Selected: ${file.name}` : 'Upload medical reports'} 
              {!file && <span>(optional)</span>}
            </p>
          </div>
          <p className="upload-hint">PDF · JPG · max 25MB</p>
        </div>

        {/* Bind loading state directly to the button */}
        <button type="submit" className="form-submit" disabled={loading}>
          {loading ? 'Submitting Request...' : 'Request Free Quote'}
        </button>

        <p className="form-footer">🔒 Your information is encrypted and never shared without consent.</p>
      </form>
    </div>
  );
};

export default QuoteForm;