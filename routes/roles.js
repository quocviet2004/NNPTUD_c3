var express = require('express');
var router = express.Router();
let Role = require('../schemas/roles');
let User = require('../schemas/users');

// CÂU 4: GET lấy tất cả user có role là id URL)
router.get('/:id/users', async function(req, res, next) {
  try {
    // Tìm các user có role khớp với ID và chưa bị xoá mềm
    let users = await User.find({ role: req.params.id, isDeleted: false }).populate('role');
    res.status(200).send(users);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: GET ALL 
router.get('/', async function(req, res, next) {
  try {
    let roles = await Role.find({ isDeleted: false });
    res.status(200).send(roles);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// CÂU 1: GET THEO ID
router.get('/:id', async function(req, res, next) {
  try {
    let role = await Role.findOne({ _id: req.params.id, isDeleted: false });
    if (!role) return res.status(404).send({ message: "Không tìm thấy Role" });
    res.status(200).send(role);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: CREATE - Thêm mới
router.post('/', async function(req, res, next) {
  try {
    let newRole = new Role(req.body);
    let result = await newRole.save();
    res.status(201).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: UPDATE - Cập nhật
router.put('/:id', async function(req, res, next) {
  try {
    let result = await Role.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// CÂU 1: DELETE (XOÁ MỀM) 
router.delete('/:id', async function(req, res, next) {
  try {
    let result = await Role.findByIdAndUpdate(req.params.id, { isDeleted: true }, { new: true });
    res.status(200).send({ message: "Đã xoá mềm thành công", data: result });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;