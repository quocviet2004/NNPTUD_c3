var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products');

// 1. GET ALL - Lấy toàn bộ danh sách (Không truy vấn, đúng yêu cầu thầy)
router.get('/', async function(req, res, next) {
  try {
    let result = await productModel.find({}); 
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// 2. GET ONE - Lấy 1 sản phẩm theo ID
router.get('/:id', async function(req, res, next) {
  try {
    let result = await productModel.findById(req.params.id);
    if (!result) return res.status(404).send({ message: "Không tìm thấy sản phẩm" });
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 3. POST - Thêm mới sản phẩm (Dùng API này để chụp Postman nộp bài)
router.post('/', async function(req, res, next) {
  try {
    let newItem = new productModel(req.body);
    let result = await newItem.save();
    res.status(201).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 4. PUT - Cập nhật sản phẩm
router.put('/:id', async function(req, res, next) {
  try {
    let result = await productModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!result) return res.status(404).send({ message: "Không tìm thấy sản phẩm để sửa" });
    res.status(200).send(result);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

// 5. DELETE - Xóa sản phẩm
router.delete('/:id', async function(req, res, next) {
  try {
    let result = await productModel.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).send({ message: "Không tìm thấy sản phẩm để xóa" });
    res.status(200).send({ message: "Đã xóa thành công", data: result });
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;