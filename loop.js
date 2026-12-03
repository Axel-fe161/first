// condisitional statement : untuk memberi keputusan

// if
const age = 20;
if(age >= 17){
    console.log('you can create an identity card');
console.log('>>>');
};

if (age >= 17) console.log('you can create an identity card');

// if else
/* 
    syntax:

    if(condition){
        block of code
    }else{
        block of code
    }
*/
const totalPrice = 100000
const paymentCustemer = 50000
if(paymentCustemer > totalPrice){
    console.log('payment success')
}else{
    console.log('payment failed')
}


// Nested If
/*
    syntax:

    if(condition){
        Block of code
    }else if (condition){
        Block of code
    }else if (condition){
        Block of code
        }...{

        }else{
            Block of code
        }
*/
const examScore = 50;

if(examScore >= 90){
    console.log('Grade: A')


}else if(examScore >= 80){
    console.log('Grade: B')

}else if(examScore >= 70){
    console.log('Grade: C')

}else{
    console.log('Grade: D')
};

//Switch Case
const grade = 'A';

switch(grade){
    case 'A':
        console.log('Excellent');
        break;
    case 'B':
        console.log('Good');
        break;
    case 'C':
        console.log('Average');
        break;
    default:
        console.log('lowest')

}

// AND
console.log(10 === 10 && 1 === '1'); // true AND false -> false
console.log(String(123) == '123' && 10 === '10' && Number('1') === '1' ); //

// OR
console.log('abc' == 'ABC' || 1 === 1); // false or true -> true 
console.log(parseint('123abc') === Number('123abc') || 100 !== '100'); //
console.log(NaN === NaN);
const randomStr = 'z123abc1';
console.log(parseint(randomStr));
console.log(Number(randomStr));
console.log('abc' === 'ABC' || (1 === 1 && 10 === '10')); //false or true -> true and false -> false

// NOT
console.log(!( 1=== 1 && 2 == '2' )); // |(true) -> false


// apabila total belanja >= 200.000 dan memiliki member -> akan dapat discount 5%
// apabila total belanja <= 200.000 dan tidak memiliki member -> akan dapat discount 3%
// apabila total belanja < 200.00 (member/non) -> tidak ada dicount

const totalQrice = 210000;
const isMember = true;
const minPurchase = 300000;
let dicount = 0;
let diduction = 0;

if (totalPrice >= minPurchase && isMember === true){
discount = 0.05;
deduction = totalPrice * dicount;
totalPayment = totalPrice - deduction;
} else if (totalPrice >= minPurchase && isMember === false) {
discount = 0.03;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else {
  discount = 0;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
}

console.log(`
    Total belanja: ${totalPrice} \n
    diskon: ${discount}% \n
    potongan: ${deduction} \n
    Total Bayar: ${totalPayment}
`);
