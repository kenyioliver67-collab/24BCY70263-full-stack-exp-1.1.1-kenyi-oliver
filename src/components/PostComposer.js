import React, { useState } from "react";
import "./PostComposer.css";

const platformRules = {
    Twitter: 280,
    LinkedIn: 3000,
    Facebook: 63206,
    Instagram: 2200,
};

function PostComposer() {
    const [platform, setPlatform] = useState("Twitter");
    const [content, setContent] = useState("");

    const isValid = content.length <= platformRules[platform];

    return ( <
        div >
        <
        h1 > Post Composer < /h1>

        <
        label > Select Platform: < /label> <
        br / >

        <
        select value = { platform }
        onChange = {
            (event) => setPlatform(event.target.value)
        } >
        <
        option value = "Twitter" > Twitter < /option> <
        option value = "Facebook" > Facebook < /option> <
        option value = "LinkedIn" > LinkedIn < /option> <
        option value = "Instagram" > Instagram < /option> < /
        select >

        <
        p >
        <
        strong > Selected Platform: < /strong> {platform} < /
        p >

        <
        label > Write Your Post: < /label> <
        br / >

        <
        textarea rows = "6"
        cols = "50"
        placeholder = "Type your post here..."
        value = { content }
        onChange = {
            (event) => setContent(event.target.value)
        } >
        <
        /textarea>

        <
        p >
        <
        strong > Characters: < /strong> {content.length} / { platformRules[platform] } <
        /p>

        <
        p > {
            isValid ? ( <
                span style = {
                    { color: "green" }
                } > ✅Ready to Publish <
                /span>
            ) : ( <
                span style = {
                    { color: "red" }
                } > ❌Character limit exceeded!
                <
                /span>
            )
        } <
        /p>

        <
        button disabled = {!isValid } >
        Publish <
        /button>

        <
        p >
        <
        strong > Your Post: < /strong> < /
        p >

        <
        p > { content } < /p> < /
        div >
    );
}

export default PostComposer;