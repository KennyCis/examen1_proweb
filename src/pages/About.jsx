import { useForm } from "react-hook-form";

function About({ onAdd }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    const dataInsert = {
      name: data.name.trim(),
      cost: Number(data.cost),
      num: Number(data.inventory),
      image: data.file?.[0]?.name || "no-image",
    };

    onAdd(dataInsert);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2>About</h2>

      
      <label>Profile photo</label>
      <input
        type="file"
        accept="image/*"
        {...register("file", {
          required: "Profile photo is required",
        })}
      />
      {errors.file && <span>{errors.file.message}</span>}

     
      <label>Name</label>
      <input
        type="text"
        placeholder="Product name"
        {...register("name", {
          required: "Name is required",
          minLength: { value: 2, message: "Min 2 characters" },
          maxLength: { value: 20, message: "Max 20 characters" },
        })}
      />
      {errors.name && <span>{errors.name.message}</span>}

     
      <label>Cost</label>
      <input
        type="number"
        step="0.01"
        placeholder="0.00"
        {...register("cost", {
          required: "Cost is required",
          min: { value: 1, message: "Cost must be greater than 0" },
        })}
      />
      {errors.cost && <span>{errors.cost.message}</span>}

     
      <label>Inventory</label>
      <input
        type="number"
        placeholder="0"
        {...register("inventory", {
          required: "Inventory is required",
          min: { value: 0, message: "Inventory cannot be negative" },
        })}
      />
      {errors.inventory && <span>{errors.inventory.message}</span>}

      
      <label>Email</label>
      <input
        type="email"
        placeholder="example@email.com"
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i,
            message: "Invalid email format",
          },
        })}
      />
      {errors.email && <span>{errors.email.message}</span>}

      
      <label>
        <input
          type="checkbox"
          {...register("conditions", {
            required: "You must accept the conditions",
          })}
        />
        I accept the terms and conditions
      </label>
      {errors.conditions && <span>{errors.conditions.message}</span>}

      <button type="submit">Save</button>
    </form>
  );
}

export default About;


