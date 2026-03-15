var express = require('express');
var router = express.Router();
let User = require('../schemas/users');

// CÂU 2: POST /enable 
router.post('/enable', async function(req, res, next) {
  try {
    const { email, username } = req.body;
    
    let user = await User.findOneAndUpdate(
      { email: email, username: username, isDeleted: false },
      { status: true },
      { new: true } 
    );
    
    if (!user) return res.status(404).send({ message: "Sai thông tin Email hoặc Username!" });
    res.status(200).send({ message: "Đã bật Status thành công", data: user });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 3: POST /disable 
router.post('/disable', async function(req, res, next) {
  try {
    const { email, username } = req.body;
    let user = await User.findOneAndUpdate(
      { email: email, username: username, isDeleted: false },
      { status: false },
      { new: true }
    );
    
    if (!user) return res.status(404).send({ message: "Sai thông tin Email hoặc Username!" });
    res.status(200).send({ message: "Đã tắt Status thành công", data: user });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: GET ALL 
router.get('/', async function(req, res, next) {
  try {
    let users = await User.find({ isDeleted: false }).populate('role');
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// CÂU 1: GET THEO ID
router.get('/:id', async function(req, res, next) {
  try {
    let user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
    if (!user) return res.status(404).send({ message: "Không tìm thấy User" });
    res.status(200).send(user);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: CREATE - Thêm mới
router.post('/', async function(req, res, next) {
  try {
    let newUser = new User(req.body);
    let result = await newUser.save();
    res.status(201).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: UPDATE - Cập nhật
router.put('/:id', async function(req, res, next) {
  try {
    let result = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: DELETE (XOÁ MỀM)
router.delete('/:id', async function(req, res, next) {
  try {
    let result = await User.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
    res.status(200).send({ message: "Đã xoá mềm thành công", data: result });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;