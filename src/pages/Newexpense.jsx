import React, { useRef, useState } from 'react';

const Newexpense = () => {
    const [arr, setArr] = useState([
        { id: 1, ExpenseName: "park", date: "21-06-2005", Credit: 500, debited: 100, place: "lucknow" },
        { id: 2, ExpenseName: "park", date: "21-06-2005", Credit: 600, debited: 100, place: "lucknow" },
    ]);

    const ExpenseNameRef = useRef();
    const dateRef = useRef();
    const CreditRef = useRef();
    const debitedRef = useRef();
    const placeRef = useRef();

    const handleAdd = () => {
        const newExpense = {
            id: arr.length + 1,
            ExpenseName: ExpenseNameRef.current.value,
            date: dateRef.current.value,
            Credit: CreditRef.current.value,
            debited: debitedRef.current.value,
            place: placeRef.current.value,
        };

        setArr([...arr, newExpense]);
        
        
    };

    const handleDelete = (val, ind) => {
        let copyArr = [...arr];
        copyArr.splice(ind, 1);
        setArr(copyArr);
    };

    let CreditSum = 0;
    let debitSum = 0;
    for (let i = 0; i < arr.length; i++) {
        // console.log(arr[i].Credit)
        CreditSum = CreditSum + Number(arr[i].Credit)
        debitSum = debitSum + Number(arr[i].debited)
    }
    
    return (
        <>
            <h1 className='text-center text-2xl font-semibold my-4'>New Expense</h1>
            <div className="flex justify-center mb-5 gap-2">
                <label className='text-2xl' htmlFor="">ExpenseName</label>
                <input ref={ExpenseNameRef} className='border-2 border-gray-400 p-1 rounded text-xl outline-none
                 w-[150px]' type="text" name="" id="" placeholder='Enter Expense' />
                <label className='text-2xl' htmlFor="">date</label>
                <input ref={dateRef} className=' w-[150px] border-2 border-gray-400 p-1 rounded text-xl outline-none' type="date" name="" id="" placeholder='Enter date' />
                <label className='text-2xl' htmlFor="">Credit</label>
                <input ref={CreditRef} className=' w-[150px] border-2 border-gray-400 p-1 rounded text-xl outline-none' type="number" name="" id="" placeholder='Enter Credit' />
                <label className='text-2xl' htmlFor="">debited</label>
                <input ref={debitedRef} className=' w-[150px] border-2 border-gray-400 p-1 rounded text-xl outline-none' type="number" name="" id="" placeholder='Enter debited' />
                <label className='text-2xl' htmlFor="">place</label>
                <input ref={placeRef} className=' w-[150px] border-2 border-gray-400 p-1 rounded text-xl outline-none' type="text" name="" id="" placeholder='Enter place' />
                <button onClick={handleAdd} className='text-xl py-1 px-4 rounded bg-green-400 text-white hover:bg-green-500'>Add</button>
            </div>
            <table className='m-auto border w-[80%] text-center my-5'>
                <thead>
                    <tr className='border-b'>
                        <th>Sno</th>
                        <th>ExpenseName</th>
                        <th>date</th>
                        <th>Credit</th>
                        <th>debited</th>
                        <th>place</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {arr.map((val, ind) => (
                        <tr key={ind} className='border-b'>
                            <td>{ind + 1}</td>
                            <td>{val.ExpenseName}</td>
                            <td>{val.date}</td>
                            <td>{val.Credit}</td>
                            <td>{val.debited}</td>
                            <td>{val.place}</td>
                            <td>
                                <td>
                                    <button onClick={() => handleDelete(val, ind)} className='border px-2 py-1 rounded bg-red-500 hover:bg-red-600 text-white font-semibold'>
                                        Delete
                                    </button>
                                </td>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            
            <div className="flex flex-col justify-center items-end pr-[180px]  ">
                <div className="">
                    Total Credit = {CreditSum}
                </div>

                <div className="">
                    Total debited = {debitSum}
                </div>

                <div className="">
                    balence = {CreditSum - debitSum}
                </div>
            </div>

        </>
    );
};

export default Newexpense;
