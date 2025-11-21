// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SimpleTransfer {
    event TransferSent(address from, address to, uint amount);

    function transfer(address payable _to) public payable {
        require(msg.value > 0, "Send some ETH");
        _to.transfer(msg.value);
        emit TransferSent(msg.sender, _to, msg.value);
    }
    function getBalance(address _user) public view returns(uint) {
    return _user.balance;  
 
}

}
