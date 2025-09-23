function bytesToAssci(bytesArray){
    return bytesArray.map((byte)=>String.fromCharCode(byte).join())
}

const bytes = [01001101, 01100001, 01111001, 01110101 01110010]