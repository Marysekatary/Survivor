'use client';
import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
 

  return (
    <div 
      className="min-h-screen flex flex-col justify-center items-center text-gray-800"
      style={{ 
        background: 'linear-gradient(to right, #c7d2fe, #fbcfe8, #fef9c3)' 
      }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full">
        <h1 className="text-3xl font-bold mb-4">Welcome!</h1>
        <p className="text-lg mb-2">You are successfully logged in.</p>
      </div>
    </div>
  );
}
