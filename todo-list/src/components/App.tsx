import { useState } from 'react';
import './App.css';
import Trash from '../assets/trash-2.svg';
import Edit from '../assets/pencil.svg';
import Completed from '../assets/bookmark-check.svg';

interface ITask {
  id: string;
  title: string;
  description: string;
  isDone: boolean;
  createdAt: string;
}

export function App() {
  const [tasks, setTasks] = useState<ITask[]>([
    {
      id: '931230',
      title: 'Curso React',
      description: 'Assistir curso de react e criar lista de tarefas',
      isDone: false,
      createdAt: '23/07/2025',
    },
  ]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return alert('Preencha título e descrição!');

    const newTask: ITask = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      isDone: false,
      createdAt: date
        ? new Date(date).toLocaleDateString('pt-BR')
        : new Date().toLocaleDateString('pt-BR'),
    };

    setTasks([...tasks, newTask]);
    setTitle('');
    setDescription('');
    setDate('');
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  };

  const editTask = (id: string) => {
    const taskToEdit = tasks.find(t => t.id === id);
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      deleteTask(id);
    }
  };

  return (
    <>
      <div className='container'>
        <form onSubmit={handleCreateTask}>
          <h1>Lista de tarefas</h1>
          <input
            placeholder='Título'
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <input
            placeholder='Descrição'
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
          <input
            type='date'
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <button type='submit'>Criar tarefa</button>
        </form>

        {tasks.map(task => (
          <div
            key={task.id}
            className={`card ${task.isDone ? 'completed' : ''}`}
          >
            <div>
              <p
                style={{
                  textDecoration: task.isDone ? 'line-through' : 'none',
                }}
              >
                Título: <span>{task.title}</span>
              </p>
              <p>
                Descrição: <span>{task.description}</span>
              </p>
              <p>
                Criada em: <span>{task.createdAt}</span>
              </p>
            </div>
            <div className='button-group'>
              <button onClick={() => editTask(task.id)} title='Editar'>
                <img src={Edit} alt='Editar' />
              </button>
              <button onClick={() => toggleComplete(task.id)} title='Concluir'>
                <img src={Completed} alt='Concluir' />
              </button>
              <button onClick={() => deleteTask(task.id)} title='Excluir'>
                <img src={Trash} alt='Excluir' />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
