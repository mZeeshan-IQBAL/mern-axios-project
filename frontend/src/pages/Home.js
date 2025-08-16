import React from 'react';

const Home = () => {
  return (
    <div className="fade-in">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-dark mb-4">Welcome to MERN Tailwind App</h1>
        <p className="text-gray-600 mb-8">
          A full-stack application built with MongoDB, Express, React, and Node.js with Tailwind CSS.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="card text-center">
            <h3 className="text-xl font-semibold mb-2 text-primary">MongoDB</h3>
            <p className="text-gray-600">NoSQL database for storing your application data.</p>
          </div>
          
          <div className="card text-center">
            <h3 className="text-xl font-semibold mb-2 text-dark">Express & Node.js</h3>
            <p className="text-gray-600">Backend framework for building robust APIs.</p>
          </div>
          
          <div className="card text-center">
            <h3 className="text-xl font-semibold mb-2 text-secondary">React & Tailwind</h3>
            <p className="text-gray-600">Frontend library with utility-first CSS framework.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;