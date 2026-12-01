import { useState } from 'react';

export const Form = () => {
    const [name, setName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [file, setFile] = useState(null);
    const [selectedImage, setSelectedImage] = useState('');

    const submitHandler = async (e) => {
        e.preventDefault();
        console.log(name);
        console.log(birthDate);
        console.log(file);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("name", name);
        formData.append("birthDate", birthDate);

        await fetch('http://localhost:3000/api/birthdates', {
            method: 'POST',
            /*headers: { "Content-Type": 'application/json' 'multipart/form-data' },*/
            body: formData /*JSON.stringify({name: name, birthDate: birthDate})*/
        }).then(response => response.json()).then(json => console.log(json)).catch((error) => console.error('Error: ', error));
    };

    return (
        <div className="form-container">
            <form onSubmit={submitHandler} encType="multipart/form-data">
                <input type="text" name="name" value={name} onChange={(e) => { setName(e.target.value) }} />
                <input type="date" name="birth-date" value={birthDate} onChange={(e) => { setBirthDate(e.target.value) }} />
                <input type="file" name="file" onChange={(e) => {
                    const file = e.target.files[0];
                    setFile(file);
                    setSelectedImage(file ? URL.createObjectURL(file) : undefined); 
                }} />
                <button type="submit">Зберегти</button>
            </form>
            <div className="image-preview">
                { selectedImage && (
                    <img src={selectedImage} width={100} height={100} alt="Обране фото" />
                )}
            </div>
        </div>
    );
};