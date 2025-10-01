define([], function() {
    return {
        init: function() {
            const chapter = document.querySelector('#mod_book-chapter h3');
            if (chapter) {
                const bar = document.createElement('div');
                bar.innerHTML = `
                    <div class="custom-bar" style="background:#eef;padding:10px;border:1px solid #ccc;margin-bottom:10px;">
                        <p>Try these interactive buttons:</p>
                        <button id="helloBtn" class="btn btn-primary">Say Hello</button>
                        <button id="colorBtn" class="btn btn-secondary">Change Color</button>
                    </div>
                `;
                chapter.parentNode.insertBefore(bar, chapter);

                // Add interactivity
                document.getElementById('helloBtn').addEventListener('click', function() {
                    alert('Hello from Moodle plugin!');
                });

                document.getElementById('colorBtn').addEventListener('click', function() {
                    bar.style.background = bar.style.background === '#eef' ? '#cfe' : '#eef';
                });
            }
        }
    };
});
