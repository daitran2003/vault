const { APIReturn } = require('./helper.js');
const SmartContractDAO = require("../data/SmartContractDAO");
const { ethers } = require("ethers");
module.exports = {
  async withdraw(req, res) {
    try {
      const { address, amount } = req.body;

      // Kiểm tra đầu vào
      if (!ethers.isAddress(address)) {
        return res.status(400).json(APIReturn(1001, {}, "Địa chỉ không hợp lệ"));
      }
      if (typeof amount !== "number" || amount <= 0) {
        return res.status(400).json(APIReturn(1002, {}, "Số lượng không hợp lệ"));
      }

      // Gọi DAO để thực hiện rút tiền
      const dao = new SmartContractDAO();
      const txHash = await dao.withdraw(address, amount);

      // Trả về kết quả
      return res.status(200).json(
        APIReturn(0, {
          to: address,
          amount: amount,
          txhash: txHash,
          success: true,
        })
      );
    } catch (error) {
      console.error(" Lỗi khi thực hiện withdraw:", error);
      return res.status(500).json(APIReturn(500, {}, "Lỗi hệ thống hoặc contract"));
    }
  },
};
