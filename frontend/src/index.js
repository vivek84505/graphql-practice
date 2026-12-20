import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css'
import './index.css';

import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from "@apollo/client";

import { ApolloProvider } from "@apollo/client/react";

const client = new ApolloClient({
  link: new HttpLink({uri:"http://localhost:4000/graphql"}),
  cache:new InMemoryCache(),
})

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider>
    <ApolloProvider client={client}>
      <BrowserRouter>   
       <App />    
    </BrowserRouter>
    </ApolloProvider>  
  </ThemeProvider>
 
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
