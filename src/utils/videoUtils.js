export const getUploadPercentage = ({ totalBytes, uploadedBytes }) => {
    return Math.round((uploadedBytes / totalBytes) * 100);
}