import React, { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMessages, markMessagesAsRead, sendFileMessage, sendTextMessage } from "../redux/slices/chatSlice";

export default function MainContent({ selectedUser })
{

    const dispatch = useDispatch();
    const { user } = useSelector((s) => s.user);
    const { Conversations } = useSelector((s) => s.chat);
    const [input, setInput] = useState("");
    const [file, setFile] = useState(null);
    const messageEndRef = useRef(null);

    const messages = selectedUser ? Conversations || [] : [];

    const scrollToBottom = () =>
    {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(() =>
    {
        scrollToBottom();
    }, [messages]);

    useEffect(() =>
    {
        if (!selectedUser || !user?.id) return;
        dispatch(fetchMessages({ senderId: user.id, receiverId: selectedUser.id }));
        dispatch(markMessagesAsRead({ senderId: user.id, receiverId: selectedUser.id }));
        console.log("messages : " + JSON.stringify(messages));
    }, [selectedUser, user]);

    // Handle Send Message/File
    const handleSend = (e) =>
    {
        e.preventDefault();
        if (!input.trim() && !file) return;

        // TEXT message
        if (input.trim())
        {
            const payload = {
                senderId: user?.id,
                receiverId: selectedUser?.id,
                text: input
            };
            dispatch(sendTextMessage(payload));
        }

        // FILE message
        if (file)
        {
            const formData = new FormData();
            formData.append("file", file);
            formData.append("senderId", user?.id);
            formData.append("receiverId", selectedUser?.id);
            formData.append("messageType", "file");

            dispatch(sendFileMessage(formData));
        }

        setInput("");
        setFile(null);
    };


    return (
        <div className="flex-1 flex flex-col">

            {/* Header */}
            <div className="h-14 bg-white border-b flex items-center px-4 font-semibold">
                {selectedUser?.name || "Welcome to Chat"}
            </div>

            {/* Chat Messages */}
            {/* Chat Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3" id="chatBox">
                {!selectedUser ? (
                    <p className="text-gray-500 text-center mt-10">
                        Select a user from the left to start chatting.
                    </p>
                ) : (
                    <>
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex w-full mb-3 ${msg.senderId === user.id ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[70%] px-4 py-3 rounded-2xl shadow-md 
          ${msg.senderId === user.id
                                            ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none"
                                            : "bg-gradient-to-r from-gray-200 to-gray-300 text-gray-900 rounded-bl-none"
                                        }`}
                                >
                                    {/* Message text */}
                                    {msg.text && (
                                        <p className="text-sm leading-relaxed whitespace-pre-line">
                                            {msg.text}
                                        </p>
                                    )}

                                    {/* File message */}
                                    {msg.fileUrl && (
                                        <a
                                            href={msg.fileUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-xs underline mt-1 block opacity-90 hover:opacity-100"
                                        >
                                            📎 {msg.fileName || "Download File"}
                                        </a>
                                    )}

                                    {/* Time stamp (optional) */}
                                    <p className="text-[10px] opacity-70 mt-1 text-right">
                                        {msg.time || ""}
                                    </p>
                                </div>
                            </div>
                        ))}

                        <div ref={messageEndRef} />
                    </>

                )}
            </div>


            {/* Input box */}
            {selectedUser && (
                <div className="p-4 bg-white border-t flex flex-col gap-3">

                    {/* File Preview */}
                    {file && (
                        <div className="flex items-center gap-3 p-2 border rounded bg-gray-100 relative">

                            {/* Image Preview */}
                            {file.type.startsWith("image/") && (
                                <img
                                    src={URL.createObjectURL(file)}
                                    className="h-14 w-14 object-cover rounded"
                                    alt="Preview"
                                />
                            )}

                            {/* PDF Preview */}
                            {file.type === "application/pdf" && (
                                <div className="flex items-center gap-2">
                                    📄 <span className="text-sm">{file.name}</span>
                                </div>
                            )}

                            {/* Video Preview */}
                            {file.type.startsWith("video/") && (
                                <video className="h-14 rounded" controls>
                                    <source src={URL.createObjectURL(file)} />
                                </video>
                            )}

                            {/* Other file types */}
                            {!file.type.startsWith("image/") &&
                                file.type !== "application/pdf" &&
                                !file.type.startsWith("video/") && (
                                    <div>
                                        📎 {file.name}
                                    </div>
                                )
                            }

                            {/* Remove file button */}
                            <button
                                onClick={() => setFile(null)}
                                className="absolute right-2 top-2 text-red-500 font-bold"
                            >
                                ✖
                            </button>
                        </div>
                    )}

                    {/* Message Input Row */}
                    <div className="flex gap-2 items-center">

                        {/* File Input */}
                        <label className="cursor-pointer text-lg">
                            📎
                            <input
                                type="file"
                                className="hidden"
                                onChange={(e) => setFile(e.target.files[0])}
                            />
                        </label>

                        <form onSubmit={(e) => handleSend(e)}>
                            {/* Text Input */}
                            <input
                                className="flex-1 border p-2 rounded"
                                placeholder="Type a message..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />

                            {/* Send Button */}
                            <button
                                type="submit"
                                className="bg-blue-500 px-4 py-2 text-white rounded"
                            >
                                Send
                            </button>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
