const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');

const app = express();

// 미들웨어 설정
app.use(express.json());
app.use(cors()); // Live Server 및 프론트엔드 통신 허용
app.use(express.static(__dirname));

// MongoDB Atlas 연결 주소
const MONGO_URI = 'mongodb+srv://zuno:spikeno0147@cluster0.tf7st76.mongodb.net/testDB?retryWrites=true&w=majority';

mongoose.connect(MONGO_URI)
  .then(() => console.log('🟢 MongoDB Atlas 연결 성공!'))
  .catch(err => console.error('🔴 DB 연결 실패:', err));

// 스키마 및 모델 정의
const UserSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});
const User = mongoose.model('User', UserSchema);

// 메인 페이지
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// [POST] 데이터 추가 테스트 API
app.post('/addUser', async (req, res) => {
  try {
    const newUser = new User({
      name: 'zuno',
      age: 25,
      email: 'zuno@example.com'
    });
    await newUser.save();
    res.send('✨ MongoDB에 데이터 저장 완료!');
  } catch (error) {
    res.status(500).send('저장 실패: ' + error.message);
  }
});

// [GET] 사용자 정보 가져오기 API (age 전송)
app.get('/getName', async (req, res) => {
  try {
    const user = await User.findOne({ name: 'zuno' });
    res.json({ age: user ? user.age : '사용자 없음' });
  } catch (error) {
    res.status(500).json({ age: '조회 실패' });
  }
});

app.listen(3000, () => {
  console.log('🚀 서버 실행 중: http://localhost:3000');
});
