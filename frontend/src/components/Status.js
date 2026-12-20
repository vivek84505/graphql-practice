export default function Status({loading,error}){
    if(loading) return <p>Loading...</p>;
    if(error) return <p className="error">Error: {error.message} </p>
    return null;
}