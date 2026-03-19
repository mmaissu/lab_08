import { GetServerSideProps } from "next";
export default function AboutSSR({ time }: { time: string }) {
    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>About SSR Page</h1>
            <p>Эта страница была построена <b>Server Side Rendering</b> и будет обновляться при каждом запросе</p>
            <p>Время построения: {time}</p>
            </div>
            );
        }
        
        export const getServerSideProps: GetServerSideProps = async () => {
            return {
                props: {
                    time: new Date().toISOString(),
                },
            };
        };