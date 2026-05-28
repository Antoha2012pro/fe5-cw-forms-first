import React from 'react'
import { ErrorMessage, Field, Form, Formik, useFormik } from 'formik';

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
    //     return errors;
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
            errors.rating = "Поставте рейтинг";
        } else if (rating < 1 || rating > 5) {
            errors.rating = "Рейтинг має бути більше 1 та менше 5";
        };
        if (!review) errors.review = "Рекомендація є обов'язковою";
        return errors;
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
            validatoOnChange={false}
            validateOnBlur
            onSubmit={(values, { resetForm }) => { // приймає ТІЛЬКИ callback. Приймається тільки 2 callback налаштування. Це типу як аттрибут у HTML
                onAddBook(values);
                resetForm()
            }}>
            {({ isSubmitting }) => ( // Всі стани форми, шо зробив користувач типу
                <Form className='flex flex-col gap-4'>
                    <div>
                        <label className='font-semibold text-sm text-gray-700 block'>Назва книги</label>
                        <Field type="text" name="title" className={inputStyle} /> {/* asd */} {/* as="сюди можна писати тег" */}
                        <ErrorMessage name="title" component="p" className='text-red-500 text-xs mt-1' />
                    </div>
                    <div>
                        <label className='font-semibold text-sm text-gray-700 block'>Автор книги</label>
                        <Field type="text" name="author" className={inputStyle} />
                        <ErrorMessage name="author" component="p" className='text-red-500 text-xs mt-1' />
                    </div>
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='font-semibold text-sm text-gray-700 block'>Жанр книги</label>
                            <Field as="select" type="text" name="genre" className={inputStyle}>
                                <option value="Фантастика">Фантастика</option>
                                <option value="Детектив">Детектив</option>
                                <option value="Бойовик">Бойовик</option>
                                <option value="Мелодрама">Мелодрама</option>
                            </Field>
                            <ErrorMessage name="genre" component="p" className='text-red-500 text-xs mt-1' />
                        </div>
                        <div>
                            <label className='font-semibold text-sm text-gray-700 block'>Рейтинг книги (1-5)</label>
                            <Field type="text" name="rating" className={inputStyle} />
                            <ErrorMessage name="rating" component="p" className='text-red-500 text-xs mt-1' />
                        </div>
                    </div>

                    <div>
                        <label className='font-semibold text-sm text-gray-700 block'>Короткий відгут</label>
                        <Field as="textarea" type="text" name="review" className={`${inputStyle} resize-none`} />
                        <ErrorMessage name="review" component="p" className='text-red-500 text-xs mt-1' />
                    </div>

                    <button type='submit' disabled={isSubmitting} className='mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-md transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm text-sm'>Зберегти книгу</button>
                </Form>
            )}
        </Formik>
    )
}

export default BookForm
