import React from 'react'
import { Form, Formik, useFormik } from 'formik';

const BookForm = ({ onAddBook }) => {
    // const formik = useFormik({ // Тут тільки зарезервовані значення
        // initialValues: {
        //     title: "",
        //     author: "",
        //     genre: "Фантастика",
        //     rating: "",
        //     review: "",
        // },
        // validate: ({ title, author, genre, rating, review }) => { // приймає ТІЛЬКИ callback. Приймається тільки один callback налаштування.
        //     const errors = {}; // Обов'язково треба зробити об'єкт помилок
        //     // Сюди можна писати що завгодно
        //     if (!title) errors.title = "Назва книги є обов'язковою";
        //     if (!author) errors.author = "Автор є обов'язковим";
        //     if (!genre) errors.genre = "Жанр є обов'язковим";
        //     if (!rating) {
        //         return errors.rating = "Поставте рейтинг";
        //     } else if (rating < 1 || rating > 5) {
        //         return errors.rating = "Рейтинг має бути більше трьох символів";
        //     };
        //     if (!review) errors.review = "Рекомендація є обов'язковою";
        // },
        // onSubmit: (values, { resetForm }) => { // приймає ТІЛЬКИ callback. Приймається тільки 2 callback налаштування. Це типу як аттрибут у HTML
        //     onAddBook(values);
        //     resetForm()
        // }
    // });

    const validateForm = ({ title, author, genre, rating, review }) => {
        const errors = {};
        if (!title) errors.title = "Назва книги є обов'язковою";
        if (!author) errors.author = "Автор є обов'язковим";
        if (!genre) errors.genre = "Жанр є обов'язковим";
        if (!rating) {
            return errors.rating = "Поставте рейтинг";
        } else if (rating < 1 || rating > 5) {
            return errors.rating = "Рейтинг має бути більше трьох символів";
        };
        if (!review) errors.review = "Рекомендація є обов'язковою";
    }

    const inputStyle = "w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 text-sm";

    return (
        // <form>
        //     <input value={formik.title}/>
        // </form>
        <Formik initialValues={{
            title: "",
            author: "",
            genre: "Фантастика",
            rating: "",
            review: ""
        }}
        validate={validateForm}
        onSubmit={(values, { resetForm }) => { // приймає ТІЛЬКИ callback. Приймається тільки 2 callback налаштування. Це типу як аттрибут у HTML
            onAddBook(values);
            resetForm()
        }}>
            {({isSubmitting}) => ( // Всі стани форми, шо зробив користувач типу
                <Form className='flex flex-col gap-4'></Form>
            )}
        </Formik>
    )
}

export default BookForm
