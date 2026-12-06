import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import React from 'react';
import Hello from './components/Hello';
import Form from './components/Form';
import Range from './components/Range';
import PostList from './components/PostList';

class App extends React.Component {
    state = {
        programs: [
            { id: '0', name: 'C++ Basics', description: 'Процедурное программирование на языке С++' },
            { id: '1', name: 'C++ OOP', description: 'Объектно-ориентированное программирование на С++' },
            { id: '2', name: 'Windows via C/C++', description: 'Разработка настольных Windows-приложений на С/С++' },
            { id: '3', name: 'Летят две стаи напильников, одно на север, другая на восток', description: 'Сколько будет стоить килограмм гвоздей, если... ' },
        ]
    };

    removePost = (id) => {
        this.setState({ programs: this.state.programs.filter(program => program.id !== id) });
    };

    render() {
        return (
            <div className="App">
                <Header />
                <PostList programs={this.state.programs} removePost={this.removePost} />
                <Hello />
                <Form />
                <Range />
            </div>
        );
    }
}

export default App;
