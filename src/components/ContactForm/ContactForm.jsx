import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import css from "./ContactForm.module.css";

const schema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Min 3 characters")
    .max(50, "Max 50 characters")
    .required("Required"),
  number: Yup.string()
    .min(3, "Min 3 characters")
    .max(50, "Max 50 characters")
    .required("Required"),
});

export default function ContactForm({ onAdd }) {
  const initialValues = { name: "", number: "" };

  const handleSubmit = (values, actions) => {
    onAdd({
      name: values.name.trim(),
      number: values.number.trim(),
    });
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label className={css.label}>
          Name
          <Field
            className={css.input}
            name="name"
            type="text"
            placeholder="Rosie Simpson"
          />
          <ErrorMessage className={css.error} name="name" component="span" />
        </label>

        <label className={css.label}>
          Number
          <Field
            className={css.input}
            name="number"
            type="text"
            placeholder="459-12-56"
          />
          <ErrorMessage className={css.error} name="number" component="span" />
        </label>

        <button className={css.btn} type="submit">
          Add contact
        </button>
      </Form>
    </Formik>
  );
}
