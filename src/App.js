import './App.css';
import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('폼 데이터:', formData);
    setSubmitted(true);
    
    // 2초 후 폼 초기화
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        password: '',
        message: ''
      });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="App">
      <div className="form-container">
        <h1>간단한 회원가입 폼</h1>
        
        {submitted ? (
          <div className="success-message">
            <h2>✓ 정상적으로 제출되었습니다!</h2>
            <p>이름: {formData.name}</p>
            <p>이메일: {formData.email}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">이름:</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="이름을 입력하세요"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">이메일:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="이메일을 입력하세요"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">비밀번호:</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="비밀번호를 입력하세요"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">메시지:</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="메시지를 입력하세요 (선택사항)"
                rows="4"
              />
            </div>

            <button type="submit" className="submit-button">
              제출하기
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
