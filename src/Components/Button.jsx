const button = ({content, onclick}) => {
    return(
        <>
        <button onclick = {onclick} 
        style = {
            {
                backgroundColor: "brown", 
                color: "white",
                border: "none",
                borderRadius: "3px",
            }
        }
    >
        {content}
        </button>
        </>
    );
};
export default button;