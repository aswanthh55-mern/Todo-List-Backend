import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import axios from "axios";

const API_URL = "http://localhost:5000/todo";


const List = (props) => {

    let { Data, setData, setIndex, setEditinput, Index, Data2, setData2, com, setcom } = props


    let HandleCom = (index) => {
        console.log(Data);

        let res = [...Data]
        res[index].iscom = !res[index].iscom
        //   res[index].isCom =  res[index].isCom == false && setIndex(null)
        //   res[index].isCom = res[index].isCom ? false:true
        
        setData2(res)


        // if (res[index].isCom==true) {
        //  sethedit(true)
        // }
        // sethedit(false)
    }
    let HandleEdit = ( id) => {
        console.log(id);
        let res = [...Data]
        // console.log(Data);
        
        let res2 = res.filter((val, indx) => id == val.id)
        console.log(res);

        setEditinput(res2[0].title)
        setIndex(id)

    }
    let HandleFilter = (filter) => {
        let res = [...Data2]
        if (filter == 'All') {
            setData(res)
        }
        else if (filter == 'Completed') {
            let res2 = res.filter((val, indx) => val.iscom == true)
            setData(res2)
        }
        else if (filter == 'NonCompleted') {
            let res2 = res.filter((val, indx) => val.iscom == false)
            setData(res2)
        }

    }




    let deleteUser = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchUsers();
    console.log(id);
    
  };

 const fetchUsers = async () => {
        console.log("inside fetchUsers");

        const res = await axios.get(API_URL);
        console.log(res);

        setData(res.data);
        setData2(res.data);
    };




    return (
        <>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" />
            <div className="body">
                <div className="z">
                    {Data2 != "" && <div className="Z2">
                        <button onClick={() => HandleFilter('All')} className="Z22">All</button>
                        <button onClick={() => HandleFilter('Completed')} className="Z22">Completed</button>
                        <button onClick={() => HandleFilter('NonCompleted')} className="Z22">Non-Completed</button>
                    </div>}
                    {Data.map((val, ind) => (
                        <>
                            {val.iscom ?
                                <div className="main2" key={ind}>
                                    <span className="val2">{val.title}</span>
                                    <div key={ind} className="sub">
                                        <button className="bt1" onClick={() => HandleCom(ind)}>{val.iscom ? "completed" : "complete"}</button>
                                        <button className="bt3" onClick={() => deleteUser(val.id)}><i class="fa-solid fa-trash"></i></button>
                                    </div>
                                </div> :
                                <div className="main" key={ind}>
                                    <span className="val">{val.title}</span>
                                    <div className="sub">
                                        {ind == Index ? <span></span> : <button className="bt1" onClick={() => HandleCom(ind)}>{val.iscom ? "completed" : " complete"}</button>}
                                        {ind == Index ? <button className="bt22" onClick={() => HandleEdit(val.id)}><i class="fa-solid fa-pen"></i></button> : <button className="bt2" onClick={() => HandleEdit( val.id)}><i class="fa-solid fa-pen"></i></button>}
                                        {ind == Index ? <span></span> : <button className="bt3" onClick={() => deleteUser(val.id)}><i class="fa-solid fa-trash"></i></button>}
                                    </div>
                                </div>
                            }

                        </>
                    ))}

                </div>
            </div>
        </>
    )
}
export default List