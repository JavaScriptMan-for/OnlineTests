import { FC  } from 'react';
import { useAppSelector } from '@/store/store';
import { useNavigate } from 'react-router-dom';
import "@styles/main_page.scss"

const MainPage: FC = () => {
  const nav = useNavigate()
  const user = useAppSelector(state => state.auth.user)

  const onClickFirstButton = () => {
    if(user && user.role == 'student') {
      nav('/my-tasks')
    }  else {
      nav('/create-test')
    }
  }


  return (
    <>
      <main id='main_page'>
        <h1>Добро пожаловать на сайт для тестирования учеников!</h1>
        <div id='butts'>
          <button onClick={onClickFirstButton} id='butt-1'>{user && user.role == 'student' ? 'Посмотреть задания' : 'Создать тест'}</button>
          <button id='butt-2'>Информация</button>
        </div>
      </main>
      <div id='info'>
        <h1>Информация</h1>
        <p>
          Этот сайт поможет учителям создавать проверочные работы для учеников.
          В меню создания теста есть удобный конструктор для создания вопросов.
          Поддерживаются вопросы с развёрнутым ответом, выбором одного или нескольких вариантов ответа,
          вопросы на сопоставление понятий и другие. Lorem ipsum dolor, sit amet consectetur adipisicing elit.
          Sit adipisci unde eum, modi quam a porro tenetur sapiente expedita doloremque veniam ducimus.
        </p>
        <h2>Преимущества этого сайта:</h2>
        <ul>
          <li>Удобный конструктор теста</li>
          <li>Автоматическая проверка тестов</li>
          <li>Возможность добавить несколько учеников в один класс, задавать им задание, отслеживать их результаты и прогресс</li>
          <li>Удобный поиск готовых тестов от других преподавателей</li>
        </ul>
        <h2>Как пользоваться ученикам?</h2>
        <ul>
          <li>Зайдите в свой профиль</li>
          <li>Нажмите "Подать заявку на вступление в класс"</li>
          <li>Введите там id класса, который есть у учителя</li>
        </ul>
      </div>
    </>  
  );
};

export default MainPage;
