import React, { useState, useEffect } from "react";
import foto1 from "../../assets/foto1.png";
import infatilIcon from "../../assets/paleta.png";
import fundamentalIIcon from "../../assets/caderno.png";
import fundamentalIIIcon from "../../assets/professor.png";
import Carrossel from "../Carroussel";
import diferencial1 from "../../assets/relogio.png";
import diferencial2 from "../../assets/onibus-escolar.png";
import diferencial3 from "../../assets/refeicao.png";
import diferencial4 from "../../assets/eua.png";
import Footer from "../Footer";
import { Link } from "react-router";
import { useNavigate } from "react-router-dom";




export default function Body() {
     
    const [events, setEvents] = useState([]);
    const [blogs, setBlogs] = useState([]);
    const navigate = useNavigate();
    
      

    return (
        <div className="flex flex-col items-center justify-center p-0  bg-white text-black">
            <img className=" w-full h-120 object-cover  lg:mb-0" src={foto1} alt="Foto 1" />
            <div className="flex flex-col bg-gray-50 justify-start pt-5  mt-8  w-full">
                <p className="text-xs text-red-900 font-bold  w-full pl-10">
                    Nosso Plano de Ensino
                </p>
                <p className="text-blue-950 font-extralight text-3xl pt-2 pl-10 lg:w-1/2 ">
                    Seu filho aprende com propósito
                </p>
                <p className="pr-5 pt-4 text-justify pl-10 w-full lg:w-1/2" >
                    A Bricks é uma escola bilíngue e humanizada que acolhe, inspira e valoriza a criança como protagonista. Criamos experiências e projetos que exploram a criatividade, a autonomia e o desenvolvimento integral. Em um ambiente afetivo e bilíngue, seu filho aprende com propósito de forma leve e natural.
                </p>
                <div flex className="flex flex-col lg:flex-row justify-center items-center w-full">
                        
                         <button
                            className="bg-red-900 text-white font-bold rounded-lg m-4 px-15 py-2 mt-4 mb-2 hover:cursor-pointer hover:bg-amber-500 transition duration-300 lg:w-xl"
                            onClick={() => {
                                navigate("/sobre");
                                window.scrollTo(0, 0);
                            }}
                            >
                            Saiba mais
                            </button>
                        <button className="bg-amber-400 text-blue-950 lg:w-m font-bold rounded-lg m-4 px-15 py-2 mt-4 mb-2 hover:cursor-pointer hover:bg-amber-500 transition duration-300  lg:w-xl " onClick={() => {
                            window.open("https://wa.me/5532988978184?text=Olá%2C%20gostaria%20de%20agendar%20uma%20visita!", "_blank");
                            }}>
                            Agende uma visita
                        </button>
                </div>
            </div>
            {/* 2ª parte da tela inicial */}
            <div className="w-full justify-center">
                <p className="text-center text-2xl font-semibold pt-10 pb-5">
                    Nossas turmas
                </p>
                <div className="flex flex-col  lg:flex-row w-full gap-3 p-4">
                    <div className="flex flex-col items-center justify-center bg-amber-400 p-5 border border-gray-300 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 w-full">
                        <img src={infatilIcon} alt="Ícone Educação Infantil" className="mb-4 h-20" />
                        <p className="text-white font-bold text-xl mb-2">
                            Educação Infantil
                        </p>
                        <p className="text-white text-center">
                            (a partir de 4 meses)
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-red-900 p-5 border border-gray-300 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 w-full">
                        <img src={fundamentalIIcon} alt="Ícone Fundamental I" className="mb-4 h-20" />
                        <p className="text-white font-bold text-xl mb-2">
                            Fundamental I
                        </p>
                        <p className="text-white text-center">
                            (anos iniciais 1º ao 5º ano)
                        </p>
                    </div>
                    <div className="flex flex-col items-center justify-center bg-blue-950 p-5 border border-gray-300 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 w-full">
                        <img src={fundamentalIIIcon} alt="Ícone Fundamental II" className="mb-4 h-20" />
                        <p className="text-white font-bold text-xl mb-2">
                            Fundamental II
                        </p>
                        <p className="text-white text-center">
                            (anos finais 6º ao 9º ano)
                        </p>
                    </div>


                </div>
                    <div flex className="flex justify-center items-center w-full">

                        <button className="bg-amber-400 text-blue-950 lg:w-m font-bold rounded-lg px-6 py-2 mt-10 mb-12 hover:cursor-pointer hover:bg-amber-500 transition duration-300 w-full lg:w-xl" onClick={() => {
                            window.open("https://wa.me/5532988978184?text=Olá%2C%20gostaria%20de%20agendar%20uma%20visita!", "_blank");
                            }}>
                            Faça agora a matrícula
                        </button>
                    </div>
            </div>
            {/* 3ª parte */}
            <div className="flex w-full">
                <div className="bg-amber-400 h-2 w-full p-2">

                </div>
                <div className="bg-blue-950 h-2 w-full p-2">

                </div>
                <div className="bg-red-900 h-2 w-full p-2">
                </div>
            </div>

            <div className="w-full">
                <p className="text-center text-2xl bg-blue-950 text-white font-semibold pt-10 pb-5">
                    Nossa Estrutura
                </p>
                <Carrossel />
            </div>

            <div className="flex w-full">
                <div className="bg-amber-400 h-2 w-full p-2">

                </div>
                <div className="bg-blue-950 h-2 w-full p-2">

                </div>
                <div className="bg-red-900 h-2 w-full p-2">
                </div>
            </div>

            <div className="w-full">
                <p className="text-center text-2xl  font-semibold text-red-900  p-10">
                    Nossos diferenciais 
                </p>
                <div className="flex  flex-col md:flex-row lg:gap-5">
                    <div className="lg:w-1/4 w-full flex flex-col items-center justify-center lg:justify-start h-80  lg:ml-5">
                          <img src={diferencial1} alt="Horario integral"  className="h-20"/>  
                          <div className="w-10/12">
                            <p className="text-center font-semibold mt-2 bg-blue-950 text-amber-400  w-full p-2 ">Horário Integral</p>
                          </div>
                          <p className="w-3/4 p-5">Funcionamos em horário integral das 7h às 19h. Mais flexibilidade para rotinas diversas!</p>
                    </div>

                    <div className="lg:w-1/4 w-full flex flex-col items-center justify-center lg:justify-start h-80  lg:ml-5">
                          <img src={diferencial2} alt="Transporte Escolar"  className="h-20"/>  
                          <div className="w-10/12">
                            <p className="text-center font-semibold mt-2 bg-red-800 text-white  w-full p-2 ">Transporte</p>
                          </div>
                          <p className="w-3/4 p-5">Conte com o nosso transporte próprio para buscar e levar seu bem mais precioso com segurança e comodidade</p>
                    </div>

                    <div className="lg:w-1/4 w-full flex flex-col items-center justify-center lg:justify-start h-80  lg:ml-5">
                          <img src={diferencial3} alt="Horario integral"  className="h-20"/>  
                          <div className="w-10/12">
                            <p className="text-center font-semibold mt-2 bg-amber-400 text-blue-900  w-full p-2 ">Alimentação</p>
                          </div>
                          <p className="w-3/4 p-3">Alimentação preparada na escola totalmente planejada por nutricionistas, feita com muito cuidado para garantir a saúde e o bem-estar dos alunos.</p>
                    </div>

                    <div className="lg:w-1/4 w-full flex flex-col items-center justify-center lg:justify-start h-80  lg:ml-5">
                          <img src={diferencial4} alt="Horario integral"  className="h-20"/>  
                          <div className="w-10/12">
                            <p className="text-center font-semibold mt-2 bg-blue-950 text-white  w-full p-2 ">Educação Bilíngue</p>
                          </div>
                          <p className="w-3/4 p-5">Educação bilíngue de qualidade, formando crianças para um futuro global e cheio de possibilidades.</p>
                    </div>
                    
                </div>
            </div>
            
            <div className="flex w-full">
                <div className="bg-blue-950 h-2 w-full p-2">

                </div>
                <div className="bg-amber-400 h-2 w-full p-2">

                </div>
                <div className="bg-red-900 h-2 w-full p-2">
                </div>
            </div>

            {events.length > 0 && (
                <div className="w-full p-10 bg-gray-100">
                    <p className="text-center text-xl text-blue-950 font-semibold pb-5">
                        Próximos Eventos
                    </p>
                    <div className="flex flex-col md:flex-row gap-5 justify-center">
                        {events.map((event, index) => (
                            <div key={index} className="bg-white p-5 border border-gray-300 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 w-full md:w-1/3">
                                <p className="text-blue-950 text-xl font-bold mb-4">{event.date}</p>
                                <p className="text-xl text-red-950 font-bold mb-2">{event.title}</p>
                                
                            </div>
                        ))}
                    </div>
                </div>
                )
            }

            {blogs.length > 0 && (
                <div className="w-full p-10 bg-blue-950">
                    <p className="text-center text-xl text-white font-semibold pb-5">
                        Blog
                    </p>
                    <div className="flex flex-col md:flex-row gap-5 justify-center">
                        {blogs.map((blog, index) => (
                            <div key={index} className="bg-white p-5 border border-gray-300 rounded-lg shadow-lg hover:shadow-2xl transition duration-300 w-full md:w-1/3">
                                <p className="text-xl text-red-950 font-bold mb-2">{blog.title}</p>
                                <p className="text-gray-700 mb-4">{blog.excerpt}</p>
                                
                            </div>
                        ))}
                    </div>
                </div>
                )
            }

            <div className="w-full flex justify-center p-5">
            </div>
            <div className="text-center justify-center w-full h-150 flex flex-col items-center mb-10">
                <p className=" text-blue-950 font-semibold text-xl p-12">Venha nos conhecer</p>
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3704.942620710609!2d-43.370526319648356!3d-21.782481628653915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x989b27f6bc7c0f%3A0xb1dac73ba2c437bc!2sBricks%20School!5e0!3m2!1spt-BR!2sbr!4v1764206655523!5m2!1spt-BR!2sbr"
                    width="80%"
                    height="80%"
                    style={{ border: 0 }}
                    
                    
                    referrerPolicy="no-referrer-when-downgrade"
                    
                ></iframe>

            </div>
            <Footer />

        </div>
    )
}