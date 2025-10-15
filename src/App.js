import React, { useState } from 'react';

function App() {
  const [form, setForm] = useState({ name: '', roll: '', dept: '' });
  const [msg, setMsg] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5001/add-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (data.success) {
        setMsg('✅ Student submitted successfully!');
        setForm({ name: '', roll: '', dept: '' }); // clear form
      } else {
        setMsg('❌ Failed to submit student!');
      }
    } catch (error) {
      console.error('Error:', error);
      setMsg('❌ Error connecting to server!');
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h3>Student Form</h3>
      <form onSubmit={onSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={onChange}
        /><br /><br />
        <input
          name="roll"
          placeholder="Roll No"
          value={form.roll}
          onChange={onChange}
        /><br /><br />
        <input
          name="dept"
          placeholder="Department"
          value={form.dept}
          onChange={onChange}
        /><br /><br />
        <button type="submit">Submit</button>
      </form>

      {msg && (
        <p style={{ color: msg.includes('✅') ? 'green' : 'red' }}>{msg}</p>
      )}
    </div>
  );
}

export default App;
