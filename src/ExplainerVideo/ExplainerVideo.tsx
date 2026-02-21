import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    interpolate,
    Audio,
    staticFile,
} from "remotion";
import data from "../../public/timestamps.json";
import config from "../../config.json";

const wordTimings = (data as any).words as { word: string; start: number; end: number }[];

export const ExplainerVideo = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const currentTime = frame / fps;

    return (
        <AbsoluteFill style={{ backgroundColor: "#0f0f1a", fontFamily: `'${config.font}', sans-serif` }}>

            {/* Audio */}
            <Audio src={staticFile("voiceover.mp3")} />

            {/* Title */}
            <div style={{
                position: "absolute",
                top: 40,
                width: "100%",
                textAlign: "center",
                color: "#2a9d8f",
                fontSize: 48,
                fontWeight: "bold",
                letterSpacing: 2,
            }}>
                {config.title}
            </div>

            {/* Words synced to audio */}
            <div style={{
                position: "absolute",
                top: "30%",
                left: "8%",
                right: "8%",
                textAlign: "center",
                lineHeight: 2,
            }}>
                {wordTimings.map((w, i) => {
                    const opacity = interpolate(
                        currentTime,
                        [w.start, w.start + 0.1],
                        [0, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    );
                    const isActive = currentTime >= w.start && currentTime <= w.end;
                    return (
                        <span key={i} style={{
                            opacity,
                            color: isActive ? "#f4a261" : "#ffffff",
                            fontSize: 38,
                            marginRight: 12,
                            display: "inline-block",
                            fontWeight: isActive ? "bold" : "normal",
                        }}>
                            {w.word}
                        </span>
                    );
                })}
            </div>

            {/* Avatar */}
            <div style={{
                position: "absolute",
                bottom: 60,
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}>
                <div style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: "#f4a261",
                }} />
                <div style={{
                    width: 100,
                    height: 120,
                    backgroundColor: "#2a9d8f",
                    borderRadius: "16px 16px 0 0",
                    position: "relative",
                }}>
                    <div style={{
                        position: "absolute",
                        width: 40,
                        height: 12,
                        backgroundColor: "#2a9d8f",
                        borderRadius: 8,
                        left: -35,
                        top: 20,
                        transform: `rotate(${Math.sin(frame / 8) * 25}deg)`,
                        transformOrigin: "right center",
                    }} />
                    <div style={{
                        position: "absolute",
                        width: 40,
                        height: 12,
                        backgroundColor: "#2a9d8f",
                        borderRadius: 8,
                        right: -35,
                        top: 20,
                        transform: `rotate(${Math.sin(frame / 8) * -25}deg)`,
                        transformOrigin: "left center",
                    }} />
                </div>
            </div>

        </AbsoluteFill>
    );
};