import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTopic } from "../../services/topicService";
import { getListQuestion } from "../../services/questionService";
import { getCookie } from "../../helpers/cookie";
import { createAnswer } from "../../services/quizService";
import "./quiz.css";
import { MdOutlineSearch } from "react-icons/md";
function Quiz() {
    const params = useParams();
    const [dataTopic, setDataTopic] = useState();
    const [dataQuestions , setDataQuestions] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getTopic(params.id);
            setDataTopic(response);
        }
        fetchApi();
    },[]);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListQuestion(params.id);
            setDataQuestions(response);
        }
        fetchApi();
    },[]);


    const handleSubmit = async (e) => {
        e.preventDefault();
        let selectedAnswers = [];
        for ( let i = 0 ; i < e.target.elements.length ; i++){
            if(e.target.elements[i].checked){
                const name = e.target.elements[i].name;
                const value = e.target.elements[i].value;

                selectedAnswers.push({
                    questionId:parseInt(name),
                    answers : parseInt(value) 
                });

            }
        }
        let options = {
            userId : parseInt(getCookie("id")) ,
            topicId : parseInt(params.id) ,
            answers : selectedAnswers
        }

        const response = await createAnswer(options);
        if (response) {
            navigate (`/result/${response.id}`);
        }
    }

    return (
        <>

            <div className="quiz__search">
                <input type="text" placeholder="Search in Quizizz library"/>
                <MdOutlineSearch className="quiz__search-icon"/>
            </div>
            <div className="quiz__box">


                <div className="quiz__header">
                    <div className="quiz__header-wrap">
                        <div className="quiz__header-box1">
                            <img src="https://quizizz.com/media/resource/gs/quizizz-media/quizzes/fb2ef2bc-0018-4205-aa58-9847b602d80d?w=200&h=200"/>
                            <div className="quiz__header-title">
                                <div className="quiz__header-head">{dataTopic && (<>{dataTopic.name}</>)}</div>
                                <div className="quiz__header-desc">
                                    <ul>
                                        <li>Quiz</li>
                                        <li>thanhle</li>
                                        <li>Computers</li>
                                        <li>85 plays</li>
                                        <li>hard</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="quiz__header-box2">
                                <ul>
                                    <li>edit</li>
                                    <li>worksheet</li>
                                    <li>share</li>
                                    <li>save</li>
                                </ul>
                                <div className="quiz__header-list2">
                                    <div className="quiz__header-preview">Preview</div>
                                    <div className="quiz__header-start">Start for FREE</div>
                                </div>

                            </div>
                    </div>
                </div>

                <div className="quiz__body">
                    <div className="quiz__body-box1">
                        <div className="quiz__question">20 question</div>
                        <div className="quiz__show">show all answers</div>
                    </div>
                    <div className="quiz__body-box2">
                        <div className="quiz__body-wrap1">
                            {dataQuestions.map((item,index) => (
                                <div className="form-quiz__item" key={index.id}>
                                    <div className="quiz__choice">{index+1}. MULTIPLE CHOICE QUESTION</div>
                                    <div className="quiz__time">30 sec • 1 pt</div>
                                    
                                </div>
                            ))}
                        </div>
                        {/* <div className="quiz__body-wrap2">
                            {dataQuestions.map((item, index) => (
                                <div className="form-quiz__item1" key={index.id}>
                                    <div className="quiz__item1-question">{item.question}</div>
                                </div>
                            ))}
                        </div> */}
                    </div>
                </div>



                <div className = "form-quiz">
                    <form onSubmit={handleSubmit}>
                        {dataQuestions.map((item,index) => (
                            <div className="form-quiz__item" key = {item.id}>
                                <p> cau {index+1} : {item.question}</p>
                                {item.answers.map((itemAns , indexAns) => (
                                    <div className="form-quiz__answer" key = {indexAns}>
                                        <input type = "radio" name = {item.id} value = {indexAns} id={`quiz-${item.id}-${indexAns}`}/>
                                        <label htmlFor={`quiz-${item.id}-${indexAns}`}>{itemAns}</label>
                                    </div>
                                ))}
                            </div>
                        ))}
                        <button type="submit">
                            nop bai
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Quiz;

