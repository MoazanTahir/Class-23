function input() {
   let age=parseInt(prompt("Enter The Age : "));
if (age>=0&&age<=12) {
    console.log("You Are A Child" );
}
else if(age>=13&&age<=17){
    console.log("You Are A Teenager" );
}
else if(age>=18&&age<=64){
    console.log("You Are A Adult" );
}
else if(age>=65){
    console.log("You Are A Senior" );
}
else{
    console.log("Invalid Age");
    
}
}
input();
// import pygame
// import chess
// import chess.engine

// # Initialize pygame
// pygame.init()

// # Set up the display
// WIDTH, HEIGHT = 512, 512
// SQUARE_SIZE = WIDTH // 8
// screen = pygame.display.set_mode((WIDTH, HEIGHT))
// pygame.display.set_caption("Chess Game")

// # Load piece images
// pieces = {}
// for piece in ['r', 'n', 'b', 'q', 'k', 'p', 'R', 'N', 'B', 'Q', 'K', 'P']:
//     pieces[piece] = pygame.image.load(f"images/{piece}.png")
//     pieces[piece] = pygame.transform.scale(pieces[piece], (SQUARE_SIZE, SQUARE_SIZE))

// # Chessboard colors
// WHITE = (240, 217, 181)
// BROWN = (181, 136, 99)

// # Initialize the chess board
// board = chess.Board()

// def draw_board():
//     for row in range(8):
//         for col in range(8):
//             color = WHITE if (row + col) % 2 == 0 else BROWN
//             pygame.draw.rect(screen, color, pygame.Rect(col * SQUARE_SIZE, row * SQUARE_SIZE, SQUARE_SIZE, SQUARE_SIZE))

// def draw_pieces():
//     board_str = str(board).split('\n')
//     for row, line in enumerate(board_str):
//         for col, piece in enumerate(line.split()):
//             if piece != '.':
//                 screen.blit(pieces[piece], (col * SQUARE_SIZE, row * SQUARE_SIZE))

// def main():
//     running = True
//     selected_square = None
//     while running:
//         draw_board()
//         draw_pieces()
//         pygame.display.flip()
        
//         for event in pygame.event.get():
//             if event.type == pygame.QUIT:
//                 running = False
//             elif event.type == pygame.MOUSEBUTTONDOWN:
//                 x, y = pygame.mouse.get_pos()
//                 col, row = x // SQUARE_SIZE, y // SQUARE_SIZE
//                 square = chess.square(col, row)
                
//                 if selected_square is None:
//                     selected_square = square
//                 else:
//                     move = chess.Move(selected_square, square)
//                     if move in board.legal_moves:
//                         board.push(move)
//                     selected_square = None
    
//     pygame.quit()

// if __name__ == "__main__":
//     main()

