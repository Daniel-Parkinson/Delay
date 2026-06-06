import "./Message.scss"

function Message(props: {message: string, title?: string}) {
    return (
        <div className="message-container">
            <div className="message">
                { props.title ? <h1>{props.title}</h1> : "" }
                <span>{props.message}</span>
            </div>
        </div>
    )
}

export default Message;