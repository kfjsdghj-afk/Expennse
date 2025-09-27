import React, { useRef, useState } from 'react';

const Expensess = () => {
  const [arr, setArr] = useState([
    { id: "1", ExpenseName: "lulumoll dekhne", price: 5000, place: "lucknow" },
    { id: "2", ExpenseName: "cricket dekhne", price: 5000, place: "lucknow" },
    { id: "3", ExpenseName: "hathi park dekhne", price: 200, place: "lucknow" },
    { id: "4", ExpenseName: "cloths buy", price: 8000, place: "lucknow" },
  ]);

  const inputName = useRef();
  const inputPrice = useRef();
  const inputPlace = useRef();

  const handleAddd = (e) => {
    e.preventDefault();
    const newExpense = {
      id: arr.length + 1,
      ExpenseName: inputName.current.value,
      price: inputPrice.current.value,
      place: inputPlace.current.value,
    };

    if (newExpense.ExpenseName && newExpense.price && newExpense.place) {
      setArr([...arr, newExpense]);
      inputName.current.value = '';
      inputPrice.current.value = '';
      inputPlace.current.value = '';
    } else {
      alert("Fill all fields");
    }
  };

  const handleDelete = (ele, ind) => {
    let copyArr = [...arr];
    copyArr.splice(ind, 1);
    setArr(copyArr);
  };

  return (
    <div>
      <h1 className='text-2xl font-semibold text-center my-3'>Expense Tracker</h1>
      <div className="flex justify-center mb-5 gap-5">
        <label className='text-2xl' htmlFor="">Expense</label>
        <input ref={inputName} className='border-2 border-gray-400 p-1 rounded text-xl outline-none' type="text" name="" id="" placeholder='Enter the Expense' />
        <label className='text-2xl' htmlFor="">Price</label>
        <input ref={inputPrice} className='border-2 border-gray-400 p-1 rounded text-xl outline-none' type="text" name="" id="" placeholder='Enter the Price' />
        <label className='text-2xl' htmlFor="">Place</label>
        <input ref={inputPlace} className='border-2 border-gray-400 p-1 rounded text-xl outline-none' type="text" name="" id="" placeholder='Enter the Place' />
        <button onClick={handleAddd} className='text-xl py-1 px-4 rounded bg-green-400 text-white hover:bg-green-500'>Add</button>
      </div>
      <table className='m-auto border w-[81%] text-center'>
        <thead>
          <tr className='border-b'>
            <th className='p-2 text-xl font-semibold'>Sno</th>
            <th className='text-xl font-semibold'>Expense</th>
            <th className='p-2 text-xl font-semibold'>Price</th>
            <th className='p-2 text-xl font-semibold'>Place</th>
            <th className='p-2 text-xl font-semibold'>Action</th>
          </tr>
        </thead>
        <tbody>
          {arr.map((ele, ind) => (
            <tr className='border-b' key={ind}>
              <td className='p-2 text-xl'>{ind + 1}</td>
              <td className='text-xl'>{ele.ExpenseName}</td>
              <td className='text-xl'>{ele.price}</td>
              <td className='text-xl'>{ele.place}</td>
              <td>
                <button onClick={() => handleDelete(ele, ind)} className='border px-2 py-1 rounded bg-red-500 hover:bg-red-600 text-white font-semibold'>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Expensess;