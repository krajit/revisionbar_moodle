define([], function() {
    return {
        init: function() {
            const chapter = document.querySelector('#mod_book-chapter h3');
            if (chapter) {
                // Parse URL parameters
                const url = new URL(window.location.href);
                const pageId = url.searchParams.get('id') || 'N/A';
                const chapterId = url.searchParams.get('chapterid') || 'N/A';

                const bar = document.createElement('div');
                bar.innerHTML = `
                    <div class="custom-bar" style="background:#eef;padding:10px;border:1px solid #ccc;margin-bottom:10px;">
                        <p>Try these interactive buttons:</p>
                        <button id="helloBtn" class="btn btn-primary">Say Hello</button>
                        <button id="colorBtn" class="btn btn-secondary">Change Color</button>
                        <div style="margin-top:10px;">
                            <strong>Page ID:</strong> ${pageId} <br>
                            <strong>Chapter ID:</strong> ${chapterId}
                        </div>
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
