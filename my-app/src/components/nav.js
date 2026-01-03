'use client';
export function Nav() {
    return (
        <aside className="nav">
                <ul className="nav__list">
                    <li className="nav__list-el">
                        <div className="el__parent">
                            <div className="el__icon">
                                <svg className="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#1"></use>
                                </svg>
                            </div>
                            <div class="el__desc">О проекте</div>
                        </div>
                        <ul class="el__submenu">
                            <li class="submenu__el"><a class="submenu__el-link" href="project_organizing.html">Оргкомитет проекта</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Экспертный совет</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Научный совет</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Методический совет</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Комиссия жюри</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="project_professional.html">Профессиональный совет</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Региональные центры</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Базы данных</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Ассоциации и объединения</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="project_events.html">План мероприятий проекта</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="project_science_events.html">Событийный календарь</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="contacts.html">Контакты</a></li>
                        </ul>
                    </li>
                    <li class="nav__list-el">
                        <div class="el__parent">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#2"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Образование</div>
                        </div>
                        <ul class="el__submenu">
                            <li class="submenu__el"><a class="submenu__el-link" href="">Электронная библиотечная система</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Тренинг-центр преподавателей</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Советы обучающихся</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Общего образования</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Профессионального образования</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Высшего образования</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Средства массовой информации</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Мероприятия</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Всероссийские</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Региональные</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Барометр образования</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Экспертный центр</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Общий зачет</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Индивидуальный зачет</a></li>
                                </ul>
                            </li>                        
                            <li class="submenu__el"><a class="submenu__el-link" href="">Годовой отчет</a></li>
                        </ul>
                    </li>
                    <li class="nav__list-el">
                        <div class="el__parent">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#3"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Профориентация</div>
                        </div>
                        <ul class="el__submenu">
                            <li class="submenu__el">
                                <span class="submenu__el-link">Навигатор абитуриента</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Дополнительное образование</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Профессиональное образование</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Высшее образование (бакалавриат)</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Высшее образование (магистратура)</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Дополнительное профессиональное образование</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международное образование</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Родительский совет</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Методический совет учителей</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">По географии</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">По истории</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">По обществознанию</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">По языкознанию</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Инновационные площадки</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Мероприятия</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Всероссийские</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Региональные</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Барометр профориентации</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Экспертный центр</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Общий зачет</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Индивидуальный зачет</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Барометр счастья</a></li>                       
                            <li class="submenu__el"><a class="submenu__el-link" href="">Годовой отчет</a></li>
                        </ul>
                    </li>
                    <li class="nav__list-el">
                        <div class="el__parent">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#4"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Наука</div>
                        </div>
                        <ul class="el__submenu">
                            <li class="submenu__el">
                                <span class="submenu__el-link">Научные школы</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Всероссийские</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Региональные</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Аспирантам и соискателям</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Аспирантура</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Диссертационные советы</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Реестр кандидатов наук</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Докторантам и соискателям</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Докторантура</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Диссертационные советы</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Реестр докторов наук</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Научные общества</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Школьные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Студенческие</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Издательская и интеллектуальная деятельность</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Издания проекта</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Российские журналы</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные журналы</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Центр интеллектуальной собственности</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Мероприятия</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Всероссийские</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Региональные</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Барометр научной деятельности</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Экспертный центр</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Общий зачет</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Индивидуальный зачет</a></li>
                                </ul>
                            </li>                     
                            <li class="submenu__el"><a class="submenu__el-link" href="">Годовой отчет</a></li>
                        </ul>
                    </li>
                    <li class="nav__list-el">
                        <div class="el__parent">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#5"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Практика</div>
                        </div>
                        <ul class="el__submenu">
                            <li class="submenu__el">
                                <span class="submenu__el-link">Фонд</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Попечительский совет</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Деятельность фонда</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Гранты</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Практика студентов</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Центры профориентации</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Места практик и стажировок</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Программы прохождении практик</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Кадровый резерв</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Бизнес-инкубатор</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Волонтерство</a></li>
                            <li class="submenu__el"><a class="submenu__el-link" href="">Банк вакансий</a></li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Мероприятия</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Международные</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Всероссийские</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Региональные</a></li>
                                </ul>
                            </li>
                            <li class="submenu__el">
                                <span class="submenu__el-link">Барометр практической деятельности</span>
                                <ul class="el__submenu">
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Экспертный центр</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Общий зачет</a></li>
                                    <li class="submenu__el"><a class="submenu__el-link" href="">Индивидуальный зачет</a></li>
                                </ul>
                            </li>                     
                            <li class="submenu__el"><a class="submenu__el-link" href="">Годовой отчет</a></li>
                        </ul>
                    </li>
                    <li class="nav__list-el">
                        <a class="el__link" href="">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#6"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Календарь науч./обр. мероп.</div>
                        </a>
                    </li>
                    <li class="nav__list-el">
                        <a class="el__link" href="">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#7"></use>
                                </svg>
                            </div>
                            <div class="el__desc">“Клубок” компетенций Векторная библ.</div>
                        </a>
                    </li>
                    <li class="nav__list-el">
                        <a class="el__link" href="">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#8"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Навигатор абитуриента</div>
                        </a>
                    </li>
                    <li class="nav__list-el">
                        <a class="el__link" href="">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#9"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Банк вакансий</div>
                        </a>
                    </li>
                    <li class="nav__list-el">
                        <a class="el__link" href="">
                            <div class="el__icon">
                                <svg class="el__icon-pic">
                                    <use xlink:href="img/sprite-nav.svg#10"></use>
                                </svg>
                            </div>
                            <div class="el__desc">Опубликовать статью</div>
                        </a>
                    </li>
                    
                    
                </ul>
            </aside>
    );
}