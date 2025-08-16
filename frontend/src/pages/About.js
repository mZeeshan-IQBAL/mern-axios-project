import React from 'react';

const About = () => {
  return (
    <div className="fade-in">
      <div className="card">
        <h1 className="text-2xl font-bold text-dark mb-6">About This Application</h1>
        
        <div className="space-y-4 text-gray-700">
          <p>
            This is a full-stack MERN (MongoDB, Express, React, Node.js) application 
            with Tailwind CSS for styling. It demonstrates a complete CRUD (Create, Read, Update, Delete) 
            implementation for managing user data.
          </p>
          
          <h2 className="text-xl font-semibold text-dark mt-6 mb-3">Features</h2>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Fully responsive design with Tailwind CSS</li>
            <li>Separate frontend and backend folders</li>
            <li>RESTful API with Express and MongoDB</li>
            <li>User management with full CRUD operations</li>
            <li>Error handling and form validation</li>
            <li>Clean, modern UI with intuitive navigation</li>
          </ul>
          
          <h2 className="text-xl font-semibold text-dark mt-6 mb-3">Technologies Used</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="bg-gray-100 p-4 rounded">
              <h3 className="font-semibold text-primary">Frontend</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>React.js with Hooks</li>
                <li>React Router for navigation</li>
                <li>Tailwind CSS for styling</li>
                <li>Axios for API calls</li>
              </ul>
            </div>
            <div className="bg-gray-100 p-4 rounded">
              <h3 className="font-semibold text-dark">Backend</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>Node.js with Express</li>
                <li>MongoDB with Mongoose ODM</li>
                <li>RESTful API design</li>
                <li>Middleware for error handling</li>
              </ul>
            </div>
          </div>
          
          <p className="mt-6">
            This project serves as a starting point for building full-stack applications 
            with the MERN stack and can be extended with additional features like 
            authentication, authorization, and more complex data models.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;