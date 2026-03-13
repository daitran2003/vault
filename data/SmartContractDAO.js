require('dotenv').config();
const { ethers } = require('ethers');
const FloppyAbi = require('../contracts/Floppy.json');
const vaultAbi = require('../contracts/vault.json');
class SmartContractDAO {
  constructor() {
    // 1. Khởi tạo provider để kết nối blockchain
    this.provider = new ethers.JsonRpcProvider("https://sepolia.infura.io/v3/29ed3543ab014103ae39881db5384fcf");
    // 2. Đọc biến môi trường
    this.token_address = process.env.TOKEN_ADDRESS;
    this.vault_address = process.env.VAULT_ADDRESS;
    this.withdrawer_private_key = process.env.WITHDRAWER_PRIVATE_KEY;
    this.withdrawer_address = process.env.WITHDRAWER_ADDRESS;

    // 3. Tạo Wallet từ private key (đã có quyền ký giao dịch)
    this.wallet = new ethers.Wallet(this.withdrawer_private_key, this.provider);
  }
  async withdraw(address, amount) {
    // 4. Tạo instance của contract Vault và gắn wallet signer
    const vaultContract = new ethers.Contract(this.vault_address, vaultAbi, this.wallet);
    // 5. Chuyển số tiền sang đơn vị Wei (giả sử token có 18 decimal)
    const value = ethers.parseUnits(amount.toString(), 18);
    // 6. Gửi giao dịch withdraw tới contract
    const tx = await vaultContract.withdraw(value, address, {
      gasLimit: 3_000_000,
    });
    // 7. Đợi giao dịch được xác nhận
    const receipt = await tx.wait();
    // 8. Trả về transaction hash
    return receipt.hash;
  }
}
module.exports = SmartContractDAO;