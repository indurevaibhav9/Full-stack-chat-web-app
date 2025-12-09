import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../redux/slices/UserSlice.js'
import Sidebar from '../components/Sidebar'
import MainSection from '../components/MainContent.jsx'
import { GetAllUsers } from '../redux/slices/UserSlice.js'

export default function Home()
{
    const dispatch = useDispatch()
    const { user: currentUser } = useSelector((state) => state.user);
    const { selectedUser } = useSelector((state) => state.user);
    const { allUsers } = useSelector((state) => state.user);

    useEffect(() =>
    {
        console.log("Fetching all users for current user id:", currentUser);
        dispatch(GetAllUsers({ currentUserId: currentUser?.id }));
        console.log("All users fetched:", allUsers);

    }, [])
    return (
        <div className="w-full h-screen flex overflow-hidden bg-gray-100 relative">

            {/* HEADER FIXED */}
            <div className="absolute top-0 left-0 w-full bg-white border-b p-4 flex justify-between items-center z-10">
                <h1 className="text-lg font-semibold">Welcome {currentUser?.name || currentUser?.mobile}</h1>

            </div>

            {/* CONTENT (FULL HEIGHT WITHOUT SCROLLING PAGE) */}
            <div className="w-full flex pt-16 overflow-hidden h-full">
                <Sidebar users={allUsers} />
                <MainSection selectedUser={selectedUser} />
            </div>

        </div>
    );

}
