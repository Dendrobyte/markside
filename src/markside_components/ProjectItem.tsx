interface ProjectItemProps {
    title: string
    description: string[]
    subtext: string | undefined
    link: string
}

function ProjectItem(props: ProjectItemProps): JSX.Element {
    // Defines a project component.
    // Takes in a title and an array for the description.
    // Every other element in the array will be bolded.
    const descriptionParts: JSX.Element[] = []

    // We act on assumption that odd elements are bolded.
    // And for the spaces, that the last element is not bolded.
    props.description.forEach((el, i) => {
        if (i % 2 !== 0) {
            descriptionParts.push(<span key={i} className='league-p-bold'> {el} </span>)
        } else {
            descriptionParts.push(<span key={i}>{el}</span>)
        }
    });

    return (
        <div className='project-section'>
            <div className='project-title'><a className='project-title-link' href={props.link}>{props.title}</a></div>
            <div className='project-desc'>{descriptionParts}</div>
            {props.subtext !== undefined ? <div className='project-subtext'>{props.subtext}</div> : null}
            <hr className='project-divide'></hr>
        </div>
        
    )
}

export default ProjectItem;

// I'm not pulling information from a backend so... it's just all here.
// I do have a backend, so I could toss this all there just as easily, but for now I'll keep the data chilling on the frontend
// since it's all static information anyway.
// Keys are the tab title (Enum type would be useful here) for retrieval in Projects tab.
export const ALL_PROJECT_ITEMS: Map<string, JSX.Element[]> = new Map<string, JSX.Element[]>([
    ["Current", [
        <ProjectItem
            title="Game TBD"
            description={["Currently thinking of a game project to run with full time in 2027, while streaming its development on YouTube and making videos around it."]}
            subtext=""
            link=""
        />,
        <ProjectItem
            title="Solo Artist Curriculum"
            description={["A map for a self directed artist to learn the fundamentals. Currently on term 3! Not made by me, I'm using it as a compass and streaming my work on YouTube."]}
            subtext="Put together by someone named Radiorunner"
            link="https://www.soloartcurriculum.com/"
        />,
        <ProjectItem
            title="Project Harbinger"
            description={["A", "full stack web application", "built to empower people to be players in their own lives,", "creating mindfulness about where they want to go", "in a world full of distractions"]}
            subtext="Finite Vault, Battles, Trials, Multiquesting: Below link old version of project, updated eventually"
            link="https://infinitegame.markobacon.com/"
        />,
    ]],
    ["General/Web Dev",[
        <ProjectItem
            title="Oink 2.0"
            description={["A Minecraft server", "focused on giving people an environment to relax and hang out", "in a game of infinite possibilities."]}
            subtext="This is a continuation of a Minecraft server I began in 2015, which is also the catalyst for teaching myself to code! I set up a home server for this and every blue moon will do some plugin development."
            link="http://www.redstoneoinkcraft.com/"
        />,
        <ProjectItem
            title="TwitLess ('22)"
            description={["A", "minimalist Twitter app", "that was being built in", "Angular JS", "with an indeterminate back-end."]}
            subtext="Project unpublished. I dropped this project when Twitter became X, and I decided that Angular wasn't quite for me."
            link="https://github.com/Dendrobyte/TwitLess"
        />,
        <ProjectItem
            title="RecipeBox ('21)"
            description={["A", "full stack web application", "built with a React front-end and generic Node backend", "alongside with 4 others.", "Our intention was to", "make recipe sharing easy and focused for users of all demographics,", "without getting bogged down by a 10 minute read before you access the recipe itself."]}
            subtext={undefined}
            link="https://github.com/amn493/RecipeBox"
        />,
        <ProjectItem
            title="CauldronWars ('16 - '17)"
            description={["Without this Minecraft minigame, I would not be the software engineer I am today. This was", " a game built around small online player sizes and designing a custom game mode,", "where", "tens of players would play on Oinkcraft every day", "and I got to discover the joy of play testing."]}
            subtext={undefined}
            link="https://github.com/Dendrobyte/CauldronWars"
        />
    ]],
    ["Games", [
        <ProjectItem
            title="Mask-erade (tbn. Eye of Attention)"
            description={["A", "spatial awareness", "memory match observation game, created using", "Godot", ". ", "Potential 2027 game candidate,", "made during Godot Wild Jam 99"]}
            subtext="Check out the Jam build on itch!"
            link="https://dendrobyte.itch.io/maskerade"
        />,
        <ProjectItem
            title="Moralitea"
            description={["A", "narrative focused", "2.5D game build in", "Godot", ". Focused on", "eliciting a moral dilemma", "through a short prototype and most importantly,", "making tea."]}
            subtext="Check out the part 1 devlog below"
            link="https://youtu.be/xU0wBG0JYO4"
        />,
        <ProjectItem
            title="TypeSkiier (Jan-Feb '26)"
            description={["A 2D typing game", "written in Lua using the Love2D engine.", "Still in pre-development, so no final version uploaded yet. Uses Kenney's asset pack(s)."]}
            subtext="I started it a while ago, but it's on pause while I get my feet a little wetter with Unity by working on Wallglider."
            link="https://dendrobyte.itch.io/typeskiier"
        />,
        <ProjectItem
            title="Oink in the Chamber ('24-'25)"
            description={["A", "multiplayer game", "built in", "Godot", "with a server built using", "Go", "from the ground up. Focuses on simple gameplay for friends to easily get together and have fun in a slightly competitive environment."]}
            subtext="Sort of on pause while prototyping, but a capstone multiplayer game to revisit. And the server needs some more work."
            link="https://github.com/Dendrobyte/OinkITC"
        />,
        <ProjectItem
            title="Death's Ballad (Oct '24)"
            description={["A game", "prototype / proof of concept", "about taking over Death's responsibilities. A", "narrative-based point-and click written in Unity,", "Death's Ballad is one of four games being prototyped for a game I'm working on with a friend."]}
            subtext="The repo is public on my GitHub, and you can download the game below via itch.io for Mac and Windows if you want to check it out! A quick 20 second demo playthrough."
            link="https://dendrobyte.itch.io/deaths-ballad"
        />,
        <ProjectItem
            title="Tetris Clone (Dec '23 - Jan '24)"
            description={["A 3 week project to give myself", "an introduction to the Godot game engine", "by re-developing a game I am very familiar with (I… love Tetris)."]}
            subtext={undefined}
            link="https://github.com/Dendrobyte/TetrisClone"
        />,
        <ProjectItem
            title="Wallglider"
            description={["In progress!", "Upload TBD."]}
            subtext="Point scoring and general procedural gen like alto and superflight, with a chill vibe. Movement like lucio wallriding and a freeroam vibe like spiderman swinging... Not for the prototype at least but for the game at the end of the day."
            link=""
        />,
        <ProjectItem
            title="Co-Obstacle Course"
            description={["Prototype for after Wallglider", "up next!", "Big focus on networking in games,", "since I'm writing the server from scratch in Golang,", "like OinkITC."]}
            subtext="--"
            link=""
        />,
        <ProjectItem
            title="OinkTowny ('18 - '19)"
            description={["A Minecraft plugin", "written in Java", "that focused on", "building a creative, non-combative survival world", "for players to connect with and collaborate in."]}
            subtext={undefined}
            link="https://github.com/Dendrobyte/OinkTowny"
        />
    ]]
]);

