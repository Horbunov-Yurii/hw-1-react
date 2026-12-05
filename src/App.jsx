import Text from './components/Text';

import List from './components/List';
import './App.css'

function App(){

   const tasks = [
  {
    id: 1,
    title: 'Вивчити JavaScript',
    completed: false,
  },
  {
    id: 2,
    title: 'Повторити React',
    completed: true,
  },
  {
    id: 3,
    title: 'Створити Task Manager',
    completed: false,
  },
  {
    id: 4,
    title: 'Виконати домашнє завдання',
    completed: true,
  },
  {
    id: 5,
    title: 'Вивчити Zustand',
    completed: false,
  },
];

const isActive = true
  

  return (
    <>
    {isActive ? (<List tasks={tasks}/>) : (<Text/>)}
      
    </> 
  )
}

export default App
