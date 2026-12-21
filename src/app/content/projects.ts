export type Project = {
    slug: string;
    title: string; 
    oneLiner: string; 
    stage: string; 
    builtWith: string;
}

export const project: Project[] = [
    {
        slug: "emotion", 
        title: "eMotion", 
        oneLiner: "A webcam app that detects emotion through hand gestures",
        stage: "Working App", 
        builtWith: "Python, OpenCv"
    }
]