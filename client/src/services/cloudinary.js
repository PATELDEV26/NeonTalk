export const uploadToCloudinary = async (file) => {
    try {
        const data = new FormData();
        data.append('file', file);
        data.append('upload_preset', 'neontalk'); // Make sure to create an unsigned preset in Cloudinary
        data.append('cloud_name', import.meta.env.VITE_CLOUDINARY_CLOUD_NAME); // We'll add this to .env

        const response = await fetch(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/upload`, {
            method: 'POST',
            body: data
        });

        const resData = await response.json();
        return resData.url.toString();
    } catch (error) {
        console.error('Error uploading file to cloudinary', error);
        throw error;
    }
};
